#!/usr/bin/env node
// Downloads public-domain Bible texts from the midvash/bible-data repository.
// English: World English Bible (public domain)
// Arabic: Smith-Van Dyke 1865 (public domain)
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = resolve(__dirname, '../public/bible')
mkdirSync(outDir, { recursive: true })

const BOOKS = [
  ['Gen', 'Genesis', 'التكوين'], ['Exod', 'Exodus', 'الخروج'], ['Lev', 'Leviticus', 'اللاويين'],
  ['Num', 'Numbers', 'العدد'], ['Deut', 'Deuteronomy', 'التثنية'], ['Josh', 'Joshua', 'يشوع'],
  ['Judg', 'Judges', 'القضاة'], ['Ruth', 'Ruth', 'راعوث'], ['1Sam', '1 Samuel', 'صموئيل الأول'],
  ['2Sam', '2 Samuel', 'صموئيل الثاني'], ['1Kgs', '1 Kings', 'الملوك الأول'], ['2Kgs', '2 Kings', 'الملوك الثاني'],
  ['1Chr', '1 Chronicles', 'أخبار الأيام الأول'], ['2Chr', '2 Chronicles', 'أخبار الأيام الثاني'],
  ['Ezra', 'Ezra', 'عزرا'], ['Neh', 'Nehemiah', 'نحميا'], ['Esth', 'Esther', 'أستير'],
  ['Job', 'Job', 'أيوب'], ['Ps', 'Psalms', 'المزامير'], ['Prov', 'Proverbs', 'الأمثال'],
  ['Eccl', 'Ecclesiastes', 'الجامعة'], ['Song', 'Song of Songs', 'نشيد الأنشاد'], ['Isa', 'Isaiah', 'إشعياء'],
  ['Jer', 'Jeremiah', 'إرميا'], ['Lam', 'Lamentations', 'مراثي إرميا'], ['Ezek', 'Ezekiel', 'حزقيال'],
  ['Dan', 'Daniel', 'دانيال'], ['Hos', 'Hosea', 'هوشع'], ['Joel', 'Joel', 'يوئيل'], ['Amos', 'Amos', 'عاموس'],
  ['Obad', 'Obadiah', 'عوبديا'], ['Jonah', 'Jonah', 'يونان'], ['Mic', 'Micah', 'ميخا'], ['Nah', 'Nahum', 'ناحوم'],
  ['Hab', 'Habakkuk', 'حبقوق'], ['Zeph', 'Zephaniah', 'صفنيا'], ['Hag', 'Haggai', 'حجي'], ['Zech', 'Zechariah', 'زكريا'],
  ['Mal', 'Malachi', 'ملاخي'], ['Matt', 'Matthew', 'متى'], ['Mark', 'Mark', 'مرقس'], ['Luke', 'Luke', 'لوقا'],
  ['John', 'John', 'يوحنا'], ['Acts', 'Acts', 'أعمال الرسل'], ['Rom', 'Romans', 'رومية'],
  ['1Cor', '1 Corinthians', 'كورنثوس الأولى'], ['2Cor', '2 Corinthians', 'كورنثوس الثانية'], ['Gal', 'Galatians', 'غلاطية'],
  ['Eph', 'Ephesians', 'أفسس'], ['Phil', 'Philippians', 'فيلبي'], ['Col', 'Colossians', 'كولوسي'],
  ['1Thess', '1 Thessalonians', 'تسالونيكي الأولى'], ['2Thess', '2 Thessalonians', 'تسالونيكي الثانية'],
  ['1Tim', '1 Timothy', 'تيموثاوس الأولى'], ['2Tim', '2 Timothy', 'تيموثاوس الثانية'], ['Titus', 'Titus', 'تيطس'],
  ['Phlm', 'Philemon', 'فليمون'], ['Heb', 'Hebrews', 'العبرانيين'], ['Jas', 'James', 'يعقوب'],
  ['1Pet', '1 Peter', 'بطرس الأولى'], ['2Pet', '2 Peter', 'بطرس الثانية'], ['1John', '1 John', 'يوحنا الأولى'],
  ['2John', '2 John', 'يوحنا الثانية'], ['3John', '3 John', 'يوحنا الثالثة'], ['Jude', 'Jude', 'يهوذا'], ['Rev', 'Revelation', 'الرؤيا'],
]

const base = 'https://raw.githubusercontent.com/midvash/bible-data/main/versions'
const TRANSLATIONS = [
  { code: 'web', lang: 'en', name: 'World English Bible', licence: 'Public domain' },
  { code: 'svd', lang: 'ar', name: 'Smith–Van Dyke (فان دايك)', licence: 'Public domain (1865)' },
]

async function getJSON(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'abide-bible-fetch' } })
      if (!res.ok) throw new Error(`${res.status} ${url}`)
      return await res.json()
    } catch (err) {
      if (i === tries - 1) throw err
      await new Promise(r => setTimeout(r, 800 * (i + 1)))
    }
  }
}

for (const t of TRANSLATIONS) {
  const books = []
  let missing = 0
  for (const [id, name, nameAr] of BOOKS) {
    try {
      const data = await getJSON(`${base}/${t.lang}/${t.code}/books/${id}.json`)
      const chapters = data.chapters.map(ch => {
        const arr = []
        for (const v of ch.verses) arr[v.number - 1] = v.text.replace(/\s+/g, ' ').trim()
        return arr
      })
      books.push({ id, name, nameAr, chapters })
      process.stdout.write('.')
    } catch {
      missing++
      process.stdout.write('x')
    }
  }
  const payload = { translation: t.code, language: t.lang, name: t.name, licence: t.licence, books }
  const file = resolve(outDir, `${t.code}.json`)
  writeFileSync(file, JSON.stringify(payload))
  console.log(`\n${t.code}: ${books.length} books, ${missing} missing -> ${file}`)
}
