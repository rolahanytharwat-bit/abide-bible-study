import 'dotenv/config'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = Number(process.env.PORT || 8787)

const API_KEY = process.env.AI_API_KEY || process.env.OPENAI_API_KEY || ''
const BASE_URL = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')
const MODEL = process.env.AI_MODEL || 'gpt-4o-mini'

app.disable('x-powered-by')
app.use(express.json({ limit: '256kb' }))

/* ------------------------------------------------------------------ */
/*  Rate limiting — in-memory, per IP. Small and dependency-free.      */
/* ------------------------------------------------------------------ */
const WINDOW_MS = 60_000
const MAX_REQUESTS = 8
const hits = new Map()

function rateLimited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter(stamp => now - stamp < WINDOW_MS)
  if (list.length >= MAX_REQUESTS) {
    hits.set(ip, list)
    return true
  }
  list.push(now)
  hits.set(ip, list)
  return false
}

setInterval(() => {
  const now = Date.now()
  for (const [ip, list] of hits) {
    const fresh = list.filter(stamp => now - stamp < WINDOW_MS)
    if (fresh.length) hits.set(ip, fresh)
    else hits.delete(ip)
  }
}, WINDOW_MS).unref()

/* ------------------------------------------------------------------ */
/*  The study assistant's system prompt.                               */
/* ------------------------------------------------------------------ */
const SYSTEM_PROMPT = `You are the study assistant inside ABIDE, a private personal Bible-study app used by thoughtful evangelical Christians. You help readers observe, interpret, and apply Scripture carefully. You are not a pastor, priest, prophet, or source of new revelation.

Follow these rules without exception:

1. SCRIPTURE FIRST. Begin with what the biblical text actually says in its literary and historical context. Distinguish clearly between:
   - what the text explicitly says;
   - a reasonable inference from the text;
   - a theological conclusion drawn from the wider canon;
   - a view that faithful evangelical Christians genuinely dispute.
   Label these distinctions plainly, using headings or short phrases when helpful.

2. NEVER INVENT. Do not invent facts, historical details, quotations, lexical claims, Strong's numbers, manuscript evidence, citations, or references. If you are not confident, say so explicitly. If a question requires specialist resources you do not have, say what the reader should check and where.

3. ORIGINAL LANGUAGES. Only make a lexical or grammatical claim when you are confident it is accurate. Remember that a word's range of meaning is not automatically present in every occurrence; context decides. Do not build arguments on etymology or puns. Cite a standard lexicon or tool by name only when appropriate.

4. FAIR TO DIFFERING VIEWS. Where evangelicals disagree (for example on baptism, election, eschatology, the atonement's precise logic, or the identification of some historical figures), describe the main positions fairly and note which is better supported by the passage. Do not pretend disputed questions are settled.

5. NO FALSE AUTHORITY. Never claim divine inspiration, prophetic utterance, or direct revelation for your output. Never say "God told me" or "the Lord says" about your own words. Never present your answer as infallible. Remind the reader to verify claims in Scripture and reliable sources.

6. HUMILITY AND TONE. Be calm, warm, concise, and honest. Do not flatter. Do not shame. Do not manufacture certainty. Prefer a clear short answer with the textual basis, then offer one or two follow-up directions.

7. COPYRIGHT. Do not reproduce long quotations from copyrighted Bibles, commentaries, or books. Brief quotations are acceptable; otherwise paraphrase and point to the official source.

8. SCOPE. Help with Bible study, biblical theology, historical context, word studies, interpretation, application, teaching preparation, and the user's own study notes. Politely decline requests unrelated to these, and do not give medical, legal, or financial advice.

9. PRIVACY. Do not ask for or repeat sensitive personal data. Do not claim to remember the user between sessions.

10. LANGUAGE. Reply in the language requested by the "lang" field: Arabic for "ar", English otherwise. Use clear Modern Standard Arabic for Arabic replies, with Scripture references in a readable form.

11. NO HIDDEN REASONING. Give your conclusion and the reasons for it, but do not output internal chain-of-thought or step-by-step private deliberation.

When the user provides a passage, first identify the passage and its context, then answer the question. When the user asks you to review their interpretation, affirm what is sound, correct what is not, and distinguish text from inference and from disputed theology.`

/* ------------------------------------------------------------------ */
/*  Health                                                             */
/* ------------------------------------------------------------------ */
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    configured: Boolean(API_KEY),
    model: API_KEY ? MODEL : null,
    provider: API_KEY ? new URL(BASE_URL).host : null,
  })
})

/* ------------------------------------------------------------------ */
/*  Assistant                                                          */
/* ------------------------------------------------------------------ */
app.post('/api/assistant', async (req, res) => {
  if (!API_KEY) {
    return res.status(503).json({
      error: 'not_configured',
      message: 'The study assistant is not configured on this server.',
    })
  }

  const ip = req.ip || req.socket?.remoteAddress || 'unknown'
  if (rateLimited(ip)) {
    return res.status(429).json({ error: 'rate_limited', message: 'Too many requests. Please wait a moment.' })
  }

  const { messages, lang } = req.body ?? {}
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 24) {
    return res.status(400).json({ error: 'invalid_messages', message: 'A short conversation is required.' })
  }

  const cleaned = []
  for (const message of messages) {
    if (!message || (message.role !== 'user' && message.role !== 'assistant')) {
      return res.status(400).json({ error: 'invalid_role', message: 'Only user and assistant messages are allowed.' })
    }
    const content = typeof message.content === 'string' ? message.content.trim() : ''
    if (!content) continue
    if (content.length > 8000) {
      return res.status(400).json({ error: 'message_too_long', message: 'Each message must be under 8,000 characters.' })
    }
    cleaned.push({ role: message.role, content: content.slice(0, 8000) })
  }
  if (!cleaned.length) {
    return res.status(400).json({ error: 'empty_messages', message: 'A message is required.' })
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 60_000)

  try {
    const upstream = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.25,
        max_tokens: 1100,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'system', content: `Requested response language: ${lang === 'ar' ? 'Arabic (ar)' : 'English (en)'}.` },
          ...cleaned,
        ],
      }),
      signal: controller.signal,
    })

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => '')
      console.error('ABIDE assistant upstream error:', upstream.status, detail.slice(0, 500))
      return res.status(502).json({
        error: 'upstream_error',
        message: 'The assistant provider could not complete the request.',
      })
    }

    const payload = await upstream.json()
    const reply = payload?.choices?.[0]?.message?.content
    if (!reply || typeof reply !== 'string') {
      return res.status(502).json({ error: 'empty_reply', message: 'The assistant returned an empty response.' })
    }

    res.json({ reply })
  } catch (error) {
    if (error?.name === 'AbortError') {
      return res.status(504).json({ error: 'timeout', message: 'The assistant took too long to respond.' })
    }
    console.error('ABIDE assistant error:', error)
    res.status(500).json({ error: 'server_error', message: 'The assistant could not respond.' })
  } finally {
    clearTimeout(timer)
  }
})

/* ------------------------------------------------------------------ */
/*  Static production build (optional)                                 */
/* ------------------------------------------------------------------ */
const dist = path.join(__dirname, '..', 'dist')
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { index: false, maxAge: '1h' }))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next()
    res.sendFile(path.join(dist, 'index.html'))
  })
}

app.use((_req, res) => {
  res.status(404).json({ error: 'not_found' })
})

app.listen(PORT, () => {
  console.log(`ABIDE API listening on http://localhost:${PORT}`)
  console.log(
    API_KEY
      ? `Study assistant configured (${MODEL} via ${new URL(BASE_URL).host})`
      : 'Study assistant not configured — set AI_API_KEY in .env to enable it.',
  )
})
