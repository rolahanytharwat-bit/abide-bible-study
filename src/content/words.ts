export interface WordOccurrence {
  reference: string
  note?: string
}

export interface WordStudy {
  id: string
  language: 'greek' | 'hebrew'
  word: string
  transliteration: string
  strongs: string
  gloss: string
  form: string
  context: string
  occurrences: WordOccurrence[]
  sourceLinks: { label: string; url: string }[]
  passage: string
}

const blbG = (n: string) => `https://www.blueletterbible.org/lexicon/${n}/kjv/tr/0-1/`
const blbH = (n: string) => `https://www.blueletterbible.org/lexicon/${n}/kjv/wlc/0-1/`
const step = (n: string) => `https://www.stepbible.org/?q=strong=${n.toUpperCase()}`

export const WORD_STUDIES: WordStudy[] = [
  {
    id: 'meno',
    language: 'greek',
    word: 'μένω',
    transliteration: 'menō',
    strongs: 'G3306',
    gloss: 'To remain, stay, abide, continue, endure.',
    form: 'In John 15:4 the imperative μείνατε is aorist active, second person plural. The participle ὁ μένων (“the one who remains”) is present active.',
    context:
      'In John 15:1–11 the word carries the sense of a living, continuing union with Christ — not a momentary visit but an enduring attachment, like a branch staying attached to the vine. It is also used for the Spirit remaining on Jesus (John 1:32–33) and for believers continuing in Christ’s word (John 8:31).',
    occurrences: [
      { reference: 'John 15:4–10', note: 'The vine and branches; remaining is the condition of fruitfulness.' },
      { reference: 'John 8:31', note: '“If you remain in my word…” — perseverance in Jesus’ teaching.' },
      { reference: '1 John 2:24', note: 'What you heard from the beginning should remain in you.' },
      { reference: 'Acts 27:31', note: 'A ordinary sense: the sailors must stay in the ship.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G3306', url: blbG('g3306') },
      { label: 'STEPBible — G3306', url: step('G3306') },
    ],
    passage: 'John 15:4',
  },
  {
    id: 'agape',
    language: 'greek',
    word: 'ἀγάπη',
    transliteration: 'agapē',
    strongs: 'G26',
    gloss: 'Love; a self-giving commitment concerned for the other’s good.',
    form: 'Noun, feminine, nominative singular. The related verb is ἀγαπάω (G25).',
    context:
      'New Testament usage does not support the popular claim that agapē is always a unique, divine love while other Greek words for love are inferior. Context determines meaning. In 1 Corinthians 13 agapē is described by its actions and character; in John 13:34–35 it marks the disciples’ life together.',
    occurrences: [
      { reference: 'John 13:34–35', note: 'A new commandment: love one another as Jesus has loved.' },
      { reference: '1 Corinthians 13:4–7', note: 'The character of love in action.' },
      { reference: '1 John 4:8', note: 'Whoever does not love does not know God, because God is love.' },
      { reference: 'Romans 5:5', note: 'God’s love poured into our hearts through the Holy Spirit.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G26', url: blbG('g26') },
      { label: 'STEPBible — G26', url: step('G26') },
    ],
    passage: '1 Corinthians 13:4',
  },
  {
    id: 'pistis',
    language: 'greek',
    word: 'πίστις',
    transliteration: 'pistis',
    strongs: 'G4102',
    gloss: 'Faith, trust, confidence; also faithfulness, fidelity.',
    form: 'Noun, feminine, nominative singular. Related verb: πιστεύω (G4100).',
    context:
      'The word can denote the act of believing, the content of belief, or the faithfulness of a person. In the Pauline letters the phrase “faith in Christ” (or “faithfulness of Christ”) is debated. Context and grammar must decide; the New Testament consistently presents salvation as received by trust in Christ rather than earned by works.',
    occurrences: [
      { reference: 'Luke 7:50', note: '“Your faith has saved you.”' },
      { reference: 'Romans 3:28', note: 'Justification by faith apart from works of the law.' },
      { reference: 'Galatians 2:20', note: 'The life lived by faith in the Son of God.' },
      { reference: 'Hebrews 11:1', note: 'Faith as the assurance of things hoped for.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G4102', url: blbG('g4102') },
      { label: 'STEPBible — G4102', url: step('G4102') },
    ],
    passage: 'Romans 3:28',
  },
  {
    id: 'charis',
    language: 'greek',
    word: 'χάρις',
    transliteration: 'charis',
    strongs: 'G5485',
    gloss: 'Grace, favor, kindness; gratitude, thanks.',
    form: 'Noun, feminine, nominative singular. Related verb: χαρίζομαι (G5483), “to give freely, forgive.”',
    context:
      'In Paul, charis is the free, unmerited favor of God that saves and sustains. In Luke 2:40 it describes the favor of God upon Jesus. The word can also mean “thanks” (1 Corinthians 15:57). The context determines whether the emphasis is divine favor, human gratitude, or gracious generosity.',
    occurrences: [
      { reference: 'Ephesians 2:8–9', note: 'Saved by grace through faith, not by works.' },
      { reference: 'John 1:16', note: 'Grace upon grace.' },
      { reference: 'Luke 2:40', note: 'The grace/favor of God was upon Jesus.' },
      { reference: '2 Corinthians 12:9', note: '“My grace is sufficient for you.”' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G5485', url: blbG('g5485') },
      { label: 'STEPBible — G5485', url: step('G5485') },
    ],
    passage: 'Ephesians 2:8',
  },
  {
    id: 'eirene',
    language: 'greek',
    word: 'εἰρήνη',
    transliteration: 'eirēnē',
    strongs: 'G1515',
    gloss: 'Peace, tranquility, harmony; the Greek equivalent of Hebrew shalom.',
    form: 'Noun, feminine, nominative singular.',
    context:
      'New Testament peace is more than the absence of conflict. It includes reconciliation with God, wholeness, and harmony among people. In Luke 2:14 the angels announce peace on earth; in Ephesians 2:14–17 Christ Himself is our peace, breaking down the dividing wall between Jew and Gentile.',
    occurrences: [
      { reference: 'Luke 2:14', note: 'The angels’ announcement of peace.' },
      { reference: 'John 14:27', note: '“Peace I leave with you; my peace I give to you.”' },
      { reference: 'Romans 5:1', note: 'Justified by faith, we have peace with God.' },
      { reference: 'Philippians 4:7', note: 'The peace of God guards the heart and mind.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G1515', url: blbG('g1515') },
      { label: 'STEPBible — G1515', url: step('G1515') },
    ],
    passage: 'John 14:27',
  },
  {
    id: 'dikaiosune',
    language: 'greek',
    word: 'δικαιοσύνη',
    transliteration: 'dikaiosynē',
    strongs: 'G1343',
    gloss: 'Righteousness, justice, right standing; conformity to God’s character and will.',
    form: 'Noun, feminine, nominative singular.',
    context:
      'The word can describe God’s own righteousness, the gift of right standing given to believers, and the ethical life that flows from it. In Romans 3:21–26 Paul holds together God’s justice and His justification of sinners. In Matthew 5:6 the hunger for righteousness is a hunger for God’s rule to be realized.',
    occurrences: [
      { reference: 'Romans 3:21–22', note: 'The righteousness of God through faith in Jesus Christ.' },
      { reference: '2 Corinthians 5:21', note: 'Christ made sin so that we might become the righteousness of God.' },
      { reference: 'Matthew 5:6', note: 'Blessed are those who hunger and thirst for righteousness.' },
      { reference: '1 Peter 2:24', note: 'Christ bore our sins so that we might live to righteousness.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G1343', url: blbG('g1343') },
      { label: 'STEPBible — G1343', url: step('G1343') },
    ],
    passage: 'Romans 3:21',
  },
  {
    id: 'logos',
    language: 'greek',
    word: 'λόγος',
    transliteration: 'logos',
    strongs: 'G3056',
    gloss: 'Word, message, speech, account, reason; in John 1:1, the divine Word.',
    form: 'Noun, masculine, nominative singular.',
    context:
      'Logos has a broad range. In Luke 1:2 it refers to the message handed down by the servants of the word. In John 1:1–14 it is a title for the preexistent Son who reveals the Father. Not every use of logos carries the full Johannine meaning; the context controls.',
    occurrences: [
      { reference: 'John 1:1–14', note: 'The Word was with God and was God, and became flesh.' },
      { reference: 'Luke 1:2', note: 'Servants of the word — the Gospel message.' },
      { reference: 'Hebrews 4:12', note: 'The word of God is living and active.' },
      { reference: 'Acts 4:31', note: 'They spoke the word of God with boldness.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G3056', url: blbG('g3056') },
      { label: 'STEPBible — G3056', url: step('G3056') },
    ],
    passage: 'John 1:1',
  },
  {
    id: 'sarx',
    language: 'greek',
    word: 'σάρξ',
    transliteration: 'sarx',
    strongs: 'G4561',
    gloss: 'Flesh, body, human nature; in Paul, the sphere of life apart from God’s Spirit.',
    form: 'Noun, feminine, nominative singular.',
    context:
      'Sarx is not inherently evil; it can simply mean physical flesh (John 1:14; Luke 24:39). Paul often uses it to describe life organized around human resources and desires rather than the Spirit (Romans 8:3–8; Galatians 5:16–17). The context distinguishes the neutral and ethical senses.',
    occurrences: [
      { reference: 'John 1:14', note: 'The Word became flesh.' },
      { reference: 'Romans 8:3–8', note: 'Life in the flesh versus life in the Spirit.' },
      { reference: 'Galatians 5:16–17', note: 'The desires of the flesh against the Spirit.' },
      { reference: 'Luke 24:39', note: 'A spirit does not have flesh and bones.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G4561', url: blbG('g4561') },
      { label: 'STEPBible — G4561', url: step('G4561') },
    ],
    passage: 'Romans 8:3',
  },
  {
    id: 'karpos',
    language: 'greek',
    word: 'καρπός',
    transliteration: 'karpos',
    strongs: 'G2590',
    gloss: 'Fruit; produce; the visible result of a life or tree.',
    form: 'Noun, masculine, nominative singular.',
    context:
      'In John 15 fruit is the result of abiding in Christ: Christlike character and witness. In Galatians 5:22–23 the fruit of the Spirit is a unified description of the Spirit’s work. In Matthew 7:16–20 fruit is the evidence of a person’s heart.',
    occurrences: [
      { reference: 'John 15:2, 5, 8', note: 'Branches that remain bear much fruit.' },
      { reference: 'Galatians 5:22–23', note: 'The fruit of the Spirit.' },
      { reference: 'Matthew 7:16–20', note: 'You will recognize them by their fruits.' },
      { reference: 'James 3:18', note: 'A harvest of righteousness is sown in peace.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G2590', url: blbG('g2590') },
      { label: 'STEPBible — G2590', url: step('G2590') },
    ],
    passage: 'John 15:5',
  },
  {
    id: 'ampelos',
    language: 'greek',
    word: 'ἄμπελος',
    transliteration: 'ampelos',
    strongs: 'G288',
    gloss: 'Vine, grapevine.',
    form: 'Noun, feminine, nominative singular.',
    context:
      'Jesus calls Himself “the true vine” (John 15:1). The image draws on Israel as God’s vine (Psalm 80; Isaiah 5:1–7; Jeremiah 2:21), often a vine that failed to produce fruit. Jesus is the true vine, the faithful Israel, in whom the branches live and bear fruit.',
    occurrences: [
      { reference: 'John 15:1, 4, 5', note: 'The true vine and the branches.' },
      { reference: 'James 3:12', note: 'A fig tree cannot bear olives, nor a vine figs.' },
      { reference: 'Revelation 14:18–19', note: 'The vine of the earth in judgment imagery.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G288', url: blbG('g288') },
      { label: 'STEPBible — G288', url: step('G288') },
    ],
    passage: 'John 15:1',
  },
  {
    id: 'klema',
    language: 'greek',
    word: 'κλῆμα',
    transliteration: 'klēma',
    strongs: 'G2814',
    gloss: 'Branch, shoot, vine branch.',
    form: 'Noun, neuter, nominative singular.',
    context:
      'The word appears in the New Testament only in John 15:2, 4, 5, 6. A branch has no independent life; it lives only by remaining attached to the vine. Jesus uses the image to describe the disciples’ dependence on Him and the seriousness of refusing to remain.',
    occurrences: [
      { reference: 'John 15:2', note: 'Every branch that bears fruit is pruned.' },
      { reference: 'John 15:4–5', note: 'The branch cannot bear fruit by itself.' },
      { reference: 'John 15:6', note: 'A branch that does not remain is withered and cast out.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G2814', url: blbG('g2814') },
      { label: 'STEPBible — G2814', url: step('G2814') },
    ],
    passage: 'John 15:5',
  },
  {
    id: 'metanoeo',
    language: 'greek',
    word: 'μετανοέω',
    transliteration: 'metanoeō',
    strongs: 'G3340',
    gloss: 'To repent, change one’s mind, turn from sin toward God.',
    form: 'Verb; the noun is μετάνοια (G3341).',
    context:
      'In Luke, repentance is not merely regret but a reorientation of life that bears fruit (Luke 3:8). It is God’s gift and human responsibility held together (Acts 5:31; 2 Timothy 2:25–26). Jesus’ call to repent is connected to the nearness of the kingdom.',
    occurrences: [
      { reference: 'Luke 5:32', note: 'Jesus came to call sinners to repentance.' },
      { reference: 'Luke 15:7', note: 'Joy in heaven over one who repents.' },
      { reference: 'Acts 2:38', note: 'Repent and be baptized.' },
      { reference: '2 Corinthians 7:10', note: 'Godly grief produces repentance.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G3340', url: blbG('g3340') },
      { label: 'STEPBible — G3340', url: step('G3340') },
    ],
    passage: 'Luke 15:7',
  },
  {
    id: 'euangelion',
    language: 'greek',
    word: 'εὐαγγέλιον',
    transliteration: 'euangelion',
    strongs: 'G2098',
    gloss: 'Good news, gospel; the announcement of God’s saving action in Jesus Christ.',
    form: 'Noun, neuter, nominative/accusative singular.',
    context:
      'The word was used in the ancient world for news of military victory or royal accession. The New Testament fills it with the content of God’s kingdom and Christ’s death and resurrection (1 Corinthians 15:1–4). It is a message to be proclaimed, not merely a personal feeling.',
    occurrences: [
      { reference: 'Mark 1:1', note: 'The beginning of the gospel of Jesus Christ.' },
      { reference: 'Romans 1:16', note: 'The gospel is the power of God for salvation.' },
      { reference: '1 Corinthians 15:1–4', note: 'The content: Christ died, was buried, and was raised.' },
      { reference: 'Galatians 1:6–9', note: 'There is no other gospel.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G2098', url: blbG('g2098') },
      { label: 'STEPBible — G2098', url: step('G2098') },
    ],
    passage: 'Romans 1:16',
  },
  {
    id: 'ekklesia',
    language: 'greek',
    word: 'ἐκκλησία',
    transliteration: 'ekklēsia',
    strongs: 'G1577',
    gloss: 'Assembly, congregation; the gathered people of God, the church.',
    form: 'Noun, feminine, nominative singular.',
    context:
      'In the Greek Old Testament the word often translates the assembly of Israel (qahal). In the New Testament it refers to local congregations and to the whole body of Christ. It is not primarily a building but a people called out and gathered by God.',
    occurrences: [
      { reference: 'Matthew 16:18', note: '“I will build my church.”' },
      { reference: 'Acts 2:42', note: 'The early church devoted itself to teaching, fellowship, bread, and prayer.' },
      { reference: 'Ephesians 1:22–23', note: 'The church as Christ’s body and fullness.' },
      { reference: '1 Corinthians 12:27', note: 'You are the body of Christ.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G1577', url: blbG('g1577') },
      { label: 'STEPBible — G1577', url: step('G1577') },
    ],
    passage: 'Acts 2:42',
  },
  {
    id: 'koinonia',
    language: 'greek',
    word: 'κοινωνία',
    transliteration: 'koinōnia',
    strongs: 'G2842',
    gloss: 'Fellowship, partnership, sharing, participation.',
    form: 'Noun, feminine, nominative singular.',
    context:
      'Koinōnia describes shared life and participation in a common reality. It can mean generous sharing of resources (2 Corinthians 8–9), partnership in the Gospel (Philippians 1:5), and participation in Christ’s body and blood (1 Corinthians 10:16).',
    occurrences: [
      { reference: 'Acts 2:42', note: 'The early church devoted itself to fellowship.' },
      { reference: '1 Corinthians 10:16', note: 'Participation in the body and blood of Christ.' },
      { reference: 'Philippians 1:5', note: 'Partnership in the gospel.' },
      { reference: '1 John 1:3', note: 'Fellowship with the Father and the Son.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G2842', url: blbG('g2842') },
      { label: 'STEPBible — G2842', url: step('G2842') },
    ],
    passage: 'Acts 2:42',
  },
  {
    id: 'elpis',
    language: 'greek',
    word: 'ἐλπίς',
    transliteration: 'elpis',
    strongs: 'G1680',
    gloss: 'Hope, confident expectation.',
    form: 'Noun, feminine, nominative singular.',
    context:
      'Biblical hope is not wishful thinking but confident expectation grounded in God’s character and promises. In Romans 5:2–5 hope is linked to suffering, endurance, and the love of God poured out by the Spirit. In Hebrews 6:19 hope is an anchor for the soul.',
    occurrences: [
      { reference: 'Romans 5:2–5', note: 'Hope does not put us to shame.' },
      { reference: 'Hebrews 6:19', note: 'Hope as a sure and steadfast anchor.' },
      { reference: '1 Peter 1:3', note: 'A living hope through the resurrection.' },
      { reference: 'Titus 2:13', note: 'The blessed hope of Christ’s appearing.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G1680', url: blbG('g1680') },
      { label: 'STEPBible — G1680', url: step('G1680') },
    ],
    passage: 'Romans 5:5',
  },
  {
    id: 'huiothesia',
    language: 'greek',
    word: 'υἱοθεσία',
    transliteration: 'huiothesia',
    strongs: 'G5206',
    gloss: 'Adoption as sons; the legal and relational placement of believers into God’s family.',
    form: 'Noun, feminine, nominative singular. Literally “placement as a son.”',
    context:
      'Paul uses this term to describe God’s initiative in bringing believers into the family of God with the rights and privileges of sonship. It is not a denial of gender equality in Christ; it reflects the legal language of the ancient world, where a son was the heir.',
    occurrences: [
      { reference: 'Romans 8:15', note: 'The Spirit of adoption by whom we cry, “Abba, Father.”' },
      { reference: 'Ephesians 1:5', note: 'Predestined for adoption through Jesus Christ.' },
      { reference: 'Galatians 4:4–5', note: 'God sent His Son to redeem us and give us adoption.' },
      { reference: 'Romans 8:23', note: 'We wait for the adoption, the redemption of our bodies.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G5206', url: blbG('g5206') },
      { label: 'STEPBible — G5206', url: step('G5206') },
    ],
    passage: 'Romans 8:15',
  },
  {
    id: 'soteria',
    language: 'greek',
    word: 'σωτηρία',
    transliteration: 'sōtēria',
    strongs: 'G4991',
    gloss: 'Salvation, deliverance, rescue, wholeness.',
    form: 'Noun, feminine, nominative singular. Related verb: σῴζω (G4982), “to save, heal, rescue.”',
    context:
      'In the Gospels the related verb can describe physical healing as well as spiritual salvation. In Paul, salvation is past (justification), present (sanctification), and future (glorification). The context indicates which aspect is in view.',
    occurrences: [
      { reference: 'Luke 1:77', note: 'Knowledge of salvation through the forgiveness of sins.' },
      { reference: 'Romans 1:16', note: 'The gospel is the power of God for salvation.' },
      { reference: 'Ephesians 2:8', note: 'Saved by grace through faith.' },
      { reference: 'Philippians 2:12–13', note: 'Work out your salvation with fear and trembling.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G4991', url: blbG('g4991') },
      { label: 'STEPBible — G4991', url: step('G4991') },
    ],
    passage: 'Ephesians 2:8',
  },
  {
    id: 'phos',
    language: 'greek',
    word: 'φῶς',
    transliteration: 'phōs',
    strongs: 'G5457',
    gloss: 'Light; illumination; the sphere of God’s truth and life.',
    form: 'Noun, neuter, nominative/accusative singular.',
    context:
      'Light is a central biblical image for God’s presence, holiness, revelation, and life. Jesus calls Himself the light of the world (John 8:12) and calls His disciples the light of the world (Matthew 5:14). Light exposes darkness and guides the way.',
    occurrences: [
      { reference: 'John 8:12', note: '“I am the light of the world.”' },
      { reference: '1 John 1:5', note: 'God is light, and in Him is no darkness.' },
      { reference: '2 Corinthians 4:6', note: 'The light of the knowledge of God’s glory in Christ.' },
      { reference: 'Matthew 5:14', note: 'You are the light of the world.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G5457', url: blbG('g5457') },
      { label: 'STEPBible — G5457', url: step('G5457') },
    ],
    passage: 'John 8:12',
  },
  {
    id: 'aletheia',
    language: 'greek',
    word: 'ἀλήθεια',
    transliteration: 'alētheia',
    strongs: 'G225',
    gloss: 'Truth; reality; faithfulness.',
    form: 'Noun, feminine, nominative singular.',
    context:
      'Biblical truth is not merely abstract correctness; it is the reality of God’s revelation in Christ. Jesus is “the truth” (John 14:6), and the Spirit is the Spirit of truth (John 16:13). Believers are sanctified in the truth of God’s word (John 17:17).',
    occurrences: [
      { reference: 'John 14:6', note: 'Jesus is the way, the truth, and the life.' },
      { reference: 'John 8:32', note: 'The truth will set you free.' },
      { reference: 'John 17:17', note: 'Sanctify them in the truth; Your word is truth.' },
      { reference: 'Ephesians 4:15', note: 'Speaking the truth in love.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — G225', url: blbG('g225') },
      { label: 'STEPBible — G225', url: step('G225') },
    ],
    passage: 'John 17:17',
  },
  {
    id: 'hesed',
    language: 'hebrew',
    word: 'חֶסֶד',
    transliteration: 'ḥesed',
    strongs: 'H2617',
    gloss: 'Steadfast love, covenant loyalty, mercy, kindness.',
    form: 'Noun, masculine. The precise vocalization and range are debated; translations include “steadfast love,” “lovingkindness,” “mercy,” and “kindness.”',
    context:
      'Ḥesed is one of the richest words in the Hebrew Bible. It describes God’s loyal, generous commitment to His covenant people, and the human kindness that reflects His character. It is not a momentary feeling but a enduring disposition expressed in action.',
    occurrences: [
      { reference: 'Exodus 34:6', note: 'The LORD abounding in steadfast love and faithfulness.' },
      { reference: 'Psalm 136', note: '“His steadfast love endures forever” — the refrain of the psalm.' },
      { reference: 'Lamentations 3:22–23', note: 'The steadfast love of the LORD never ceases.' },
      { reference: 'Micah 6:8', note: 'To love kindness (ḥesed) and walk humbly with God.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H2617', url: blbH('h2617') },
      { label: 'STEPBible — H2617', url: step('H2617') },
    ],
    passage: 'Lamentations 3:22',
  },
  {
    id: 'emet',
    language: 'hebrew',
    word: 'אֱמֶת',
    transliteration: 'ʾĕmet',
    strongs: 'H571',
    gloss: 'Truth, faithfulness, reliability, firmness.',
    form: 'Noun, feminine.',
    context:
      'ʾĔmet combines the ideas of truth and faithfulness. God is true and reliable; His words can be trusted. Human truthfulness is a reflection of His character. The word often appears alongside ḥesed (steadfast love) in descriptions of God’s covenant faithfulness.',
    occurrences: [
      { reference: 'Genesis 24:27', note: 'God’s steadfast love and faithfulness.' },
      { reference: 'Psalm 25:5', note: 'Lead me in Your truth and teach me.' },
      { reference: 'Psalm 119:160', note: 'The sum of Your word is truth.' },
      { reference: 'Daniel 9:13', note: 'God’s truth/faithfulness in His dealings with Israel.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H571', url: blbH('h571') },
      { label: 'STEPBible — H571', url: step('H571') },
    ],
    passage: 'Psalm 25:5',
  },
  {
    id: 'berit',
    language: 'hebrew',
    word: 'בְּרִית',
    transliteration: 'bĕrît',
    strongs: 'H1285',
    gloss: 'Covenant, agreement, treaty, binding relationship.',
    form: 'Noun, feminine.',
    context:
      'Covenant is a central organizing concept in Scripture: Noah, Abraham, Sinai, David, and the new covenant. A covenant involves promises, obligations, and a relationship. The New Testament’s “new covenant” language (Luke 22:20; Hebrews 8) draws directly on Jeremiah 31:31–34.',
    occurrences: [
      { reference: 'Genesis 15', note: 'God’s covenant with Abraham ratified by a sign.' },
      { reference: 'Exodus 19–24', note: 'The covenant at Sinai.' },
      { reference: 'Jeremiah 31:31–34', note: 'The promise of a new covenant.' },
      { reference: 'Luke 22:20', note: 'The cup of the new covenant in Christ’s blood.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H1285', url: blbH('h1285') },
      { label: 'STEPBible — H1285', url: step('H1285') },
    ],
    passage: 'Jeremiah 31:31',
  },
  {
    id: 'shalom',
    language: 'hebrew',
    word: 'שָׁלוֹם',
    transliteration: 'šālôm',
    strongs: 'H7965',
    gloss: 'Peace, wholeness, welfare, completeness, harmony.',
    form: 'Noun, masculine.',
    context:
      'Šālôm is broader than the absence of war. It describes a state of wholeness and right relationship — with God, others, and creation. It is a common greeting and a prophetic vision of the Messianic age. The Greek eirēnē often translates it in the Septuagint.',
    occurrences: [
      { reference: 'Numbers 6:24–26', note: 'The priestly blessing: “May the LORD lift up His countenance and give you peace.”' },
      { reference: 'Isaiah 26:3', note: 'Perfect peace for the mind stayed on God.' },
      { reference: 'Jeremiah 29:7', note: 'Seek the peace/welfare of the city.' },
      { reference: 'Micah 5:5', note: 'The coming ruler will be our peace.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H7965', url: blbH('h7965') },
      { label: 'STEPBible — H7965', url: step('H7965') },
    ],
    passage: 'Numbers 6:26',
  },
  {
    id: 'tsedeq',
    language: 'hebrew',
    word: 'צֶדֶק',
    transliteration: 'ṣedeq',
    strongs: 'H6664',
    gloss: 'Righteousness, justice, right order; the related noun ṣĕdāqāh (H6666) emphasizes righteous action.',
    form: 'Noun, masculine.',
    context:
      'In the Hebrew Bible righteousness and justice are closely related. God’s righteousness is His faithful, saving action on behalf of His people and His commitment to right order. Human righteousness is conformity to His covenant and concern for justice, especially for the vulnerable.',
    occurrences: [
      { reference: 'Genesis 15:6', note: 'Abraham believed God, and it was counted to him as righteousness.' },
      { reference: 'Amos 5:24', note: 'Let justice roll down like waters.' },
      { reference: 'Micah 6:8', note: 'To do justice, love kindness, walk humbly with God.' },
      { reference: 'Isaiah 1:17', note: 'Learn to do good; seek justice.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H6664', url: blbH('h6664') },
      { label: 'STEPBible — H6664', url: step('H6664') },
    ],
    passage: 'Amos 5:24',
  },
  {
    id: 'ruach',
    language: 'hebrew',
    word: 'רוּחַ',
    transliteration: 'rûaḥ',
    strongs: 'H7307',
    gloss: 'Spirit, wind, breath, life-force.',
    form: 'Noun, feminine (sometimes masculine in form).',
    context:
      'The same word can mean wind, breath, or spirit. Context determines which. The Spirit of God is active in creation (Genesis 1:2), empowers leaders and prophets, and is promised in the new covenant (Ezekiel 36:26–27; Joel 2:28–29).',
    occurrences: [
      { reference: 'Genesis 1:2', note: 'The Spirit/wind of God hovering over the waters.' },
      { reference: 'Ezekiel 37:9', note: 'The breath/spirit that gives life to dry bones.' },
      { reference: 'Joel 2:28–29', note: 'God will pour out His Spirit on all flesh.' },
      { reference: 'Isaiah 61:1', note: 'The Spirit of the Lord God is upon the servant.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H7307', url: blbH('h7307') },
      { label: 'STEPBible — H7307', url: step('H7307') },
    ],
    passage: 'Ezekiel 37:9',
  },
  {
    id: 'torah',
    language: 'hebrew',
    word: 'תּוֹרָה',
    transliteration: 'tôrāh',
    strongs: 'H8451',
    gloss: 'Instruction, teaching, law; the Pentateuch and God’s revealed will.',
    form: 'Noun, feminine.',
    context:
      'Tôrāh is more than legal code; it means instruction or teaching. It is God’s gracious guidance for covenant life. The New Testament does not reject God’s instruction but fulfills it in Christ (Matthew 5:17; Romans 8:3–4).',
    occurrences: [
      { reference: 'Psalm 1:2', note: 'The blessed person delights in the law of the LORD.' },
      { reference: 'Proverbs 3:1', note: 'Do not forget my teaching (tôrāh).' },
      { reference: 'Jeremiah 31:33', note: 'I will put My law within them.' },
      { reference: 'Isaiah 2:3', note: 'Out of Zion shall go forth the law/instruction.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H8451', url: blbH('h8451') },
      { label: 'STEPBible — H8451', url: step('H8451') },
    ],
    passage: 'Psalm 1:2',
  },
  {
    id: 'aman',
    language: 'hebrew',
    word: 'אָמַן',
    transliteration: 'ʾāman',
    strongs: 'H539',
    gloss: 'To be firm, secure, trustworthy; to believe, trust, have faith.',
    form: 'Verb; the hiphil stem (heʾĕmîn) commonly means “to believe” or “to trust.”',
    context:
      'The root carries the idea of firmness and reliability. To believe God is to trust that He is true and faithful. Genesis 15:6 uses the hiphil of this verb for Abraham’s faith, which is echoed in Romans 4 and Galatians 3.',
    occurrences: [
      { reference: 'Genesis 15:6', note: 'Abraham believed the LORD.' },
      { reference: 'Exodus 14:31', note: 'Israel believed the LORD and His servant Moses.' },
      { reference: 'Isaiah 7:9', note: 'If you are not firm in faith, you will not be firm at all.' },
      { reference: 'Habakkuk 2:4', note: 'The righteous shall live by his faith/faithfulness.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H539', url: blbH('h539') },
      { label: 'STEPBible — H539', url: step('H539') },
    ],
    passage: 'Genesis 15:6',
  },
  {
    id: 'qadosh',
    language: 'hebrew',
    word: 'קָדוֹשׁ',
    transliteration: 'qādôš',
    strongs: 'H6918',
    gloss: 'Holy, set apart, sacred.',
    form: 'Adjective; the noun qōdeš (H6944) means holiness or sanctuary.',
    context:
      'Holiness means being set apart from the ordinary and dedicated to God. God is holy, and His people are called to reflect His holiness (Leviticus 11:44–45; 1 Peter 1:15–16). Holiness is not mere separation from the world; it is belonging wholly to God.',
    occurrences: [
      { reference: 'Leviticus 11:44–45', note: '“Be holy, for I am holy.”' },
      { reference: 'Isaiah 6:3', note: '“Holy, holy, holy is the LORD of hosts.”' },
      { reference: 'Psalm 99:3', note: 'God’s name is holy and awesome.' },
      { reference: 'Isaiah 57:15', note: 'The high and lofty One who inhabits eternity, whose name is Holy.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H6918', url: blbH('h6918') },
      { label: 'STEPBible — H6918', url: step('H6918') },
    ],
    passage: 'Isaiah 6:3',
  },
  {
    id: 'yada',
    language: 'hebrew',
    word: 'יָדַע',
    transliteration: 'yādaʿ',
    strongs: 'H3045',
    gloss: 'To know, perceive, recognize, experience; in some contexts, intimate knowledge.',
    form: 'Verb; qal stem is the common form.',
    context:
      'Knowledge in Hebrew thought is not merely intellectual. It includes experience, relationship, and recognition. “To know the LORD” is the heart of covenant life (Jeremiah 31:34; Hosea 6:6). The verb can also describe intimate sexual knowledge (Genesis 4:1); context determines the sense.',
    occurrences: [
      { reference: 'Genesis 4:1', note: 'Adam knew Eve — intimate knowledge.' },
      { reference: 'Jeremiah 31:34', note: 'They shall all know Me, from the least to the greatest.' },
      { reference: 'Hosea 6:6', note: 'The knowledge of God rather than sacrifice.' },
      { reference: 'Psalm 46:10', note: '“Be still, and know that I am God.”' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H3045', url: blbH('h3045') },
      { label: 'STEPBible — H3045', url: step('H3045') },
    ],
    passage: 'Jeremiah 31:34',
  },
  {
    id: 'ebed',
    language: 'hebrew',
    word: 'עֶבֶד',
    transliteration: 'ʿebed',
    strongs: 'H5650',
    gloss: 'Servant, slave, attendant; one who belongs to and serves a master.',
    form: 'Noun, masculine.',
    context:
      'The word can describe ordinary servants, royal officials, and the covenant servant of God. It is used of Moses, David, and the Servant of the LORD in Isaiah 42–53. The New Testament’s language of Jesus as servant (Philippians 2:7) draws on this background.',
    occurrences: [
      { reference: 'Exodus 21:5–6', note: 'The willing servant who chooses to remain.' },
      { reference: 'Isaiah 42:1', note: '“Behold my servant, whom I uphold.”' },
      { reference: 'Isaiah 52:13–53:12', note: 'The suffering Servant.' },
      { reference: 'Psalm 34:22', note: 'The LORD redeems the life of His servants.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H5650', url: blbH('h5650') },
      { label: 'STEPBible — H5650', url: step('H5650') },
    ],
    passage: 'Isaiah 42:1',
  },
  {
    id: 'nephesh',
    language: 'hebrew',
    word: 'נֶפֶשׁ',
    transliteration: 'nepeš',
    strongs: 'H5315',
    gloss: 'Soul, life, self, person, living being; the whole person as a living creature.',
    form: 'Noun, feminine.',
    context:
      'Nepeš often means the whole living person rather than a detachable “soul” substance. It can mean life itself, appetite, or the inner self. Genesis 2:7 describes the human as a “living being” (nepeš ḥayyāh). Care is needed when importing later philosophical dualism into the text.',
    occurrences: [
      { reference: 'Genesis 2:7', note: 'The man became a living being (nepeš ḥayyāh).' },
      { reference: 'Psalm 42:1', note: 'As a deer pants for water, so my soul pants for God.' },
      { reference: 'Ezekiel 18:4', note: 'The soul that sins shall die.' },
      { reference: 'Deuteronomy 6:5', note: 'Love the LORD with all your soul.' },
    ],
    sourceLinks: [
      { label: 'Blue Letter Bible — H5315', url: blbH('h5315') },
      { label: 'STEPBible — H5315', url: step('H5315') },
    ],
    passage: 'Psalm 42:1',
  },
]
