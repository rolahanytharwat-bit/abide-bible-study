export interface KeyTerm {
  term: string
  original: string
  transliteration: string
  strongs: string
  note: string
  source: string
}

export interface GuidedStudy {
  id: string
  number: number
  title: string
  titleAr?: string
  reference: string
  chapterStart: number
  verseStart: number
  chapterEnd: number
  verseEnd: number
  objective: string
  context: string[]
  observations: string[]
  interpretation: string[]
  theology: string[]
  perspectives?: string
  questions: string[]
  application: string[]
  prayer: string
  keyTerms?: KeyTerm[]
}

const blb = (n: string) => `https://www.blueletterbible.org/lexicon/${n}/kjv/tr/0-1/`

export const LUKE_STUDIES: GuidedStudy[] = [
  {
    id: 'luke-01',
    number: 1,
    title: 'Why Luke Wrote His Gospel',
    titleAr: 'لماذا كتب لوقا إنجيله',
    reference: 'Luke 1:1–4',
    chapterStart: 1,
    verseStart: 1,
    chapterEnd: 1,
    verseEnd: 4,
    objective:
      'To understand Luke’s stated purpose: to give Theophilus a trustworthy, orderly account of what God has accomplished in Jesus Christ.',
    context: [
      'Luke opens with a formal preface — the kind of polished introduction used by ancient historians. Only Luke among the four Gospels begins this way. He writes as an careful investigator, not as a detached observer: the events he records were handed down by “eyewitnesses and servants of the word.”',
      'The Gospel is the first volume of a two-part work. Acts 1:1–2 refers back to “the first book” and to “all that Jesus began to do and to teach.” Luke’s account is therefore part of a larger narrative that continues into the mission of the early church.',
      'The recipient is called “most excellent Theophilus.” The title suggests a person of some social standing, perhaps a patron or an official. The name means “lover of God.” Some interpreters think it is a symbolic name for every believer; others, more plausibly, take it as a real person who may also represent a wider audience. Luke does not say.',
      'Luke’s wider themes are already implicit here: God keeps His promises, salvation is for all nations, the Holy Spirit directs events, and the poor and overlooked are remembered. The Gospel’s structure moves from Galilee to Jerusalem, where Jesus accomplishes redemption and then commissions witnesses.',
    ],
    observations: [
      '“Many have undertaken” — Luke is not the only one writing; he situates his work among existing accounts rather than dismissing them.',
      'The chain of transmission is explicit: eyewitnesses → servants of the word → written accounts → Luke’s careful investigation.',
      'Luke claims to have “followed all things closely for some time past” and to write “in order” — an emphasis on careful method, not mere collection.',
      'The stated aim is “that you may know the certainty” of what Theophilus “was instructed” — the Gospel is written for assurance and grounded instruction.',
    ],
    interpretation: [
      'The preface does not claim that the other accounts are false. It claims that Luke has done the patient work of investigation and ordered his material so that the reader can be confident. “Orderly” does not necessarily mean strict chronological sequence; Luke arranges material with theological and narrative purpose, as the rest of the Gospel shows.',
      'The word “certainty” carries the sense of firmness or security, not a naïve absence of questions. Luke wants Theophilus to stand on something solid: the fulfillment of God’s promises in real history, attested by witnesses.',
      '“Instructed” is the language of catechesis — teaching already received. Luke writes to deepen and stabilize faith that has begun, not to entertain curiosity. The church has always needed this kind of steady, well-grounded account.',
    ],
    theology: [
      'God is a God who acts in history and then gives His people a trustworthy witness to those acts. Revelation is not merely inner impression; it is rooted in events and in the testimony of those who saw them.',
      'The Gospel is for assurance. Confidence in Christ is not opposed to careful investigation; Luke models both. Faith seeks understanding, and understanding strengthens faith.',
      'Salvation history has a shape: promise, fulfillment, witness, and mission. Luke’s preface places the reader inside that movement.',
    ],
    perspectives:
      'The identity of Theophilus (a real patron, a symbolic name, or both) and the precise date of Luke (commonly placed somewhere between the early 60s and the 80s) are debated among careful evangelical scholars. The text’s purpose does not depend on settling either question.',
    questions: [
      'What does Luke claim about the sources and method behind his Gospel?',
      'Why does it matter that Luke writes “so that you may know the certainty” rather than “so that you may hear something new”?',
      'How does the identity of Theophilus shape the way you read the Gospel?',
      'Where do you most need firm ground in your own faith at present?',
    ],
    application: [
      'Read Luke 1:1–4 slowly, then write one sentence naming what you already believe and want to understand more deeply.',
      'Commit to reading this Gospel as a sustained narrative, not a collection of isolated verses. Keep a running note of what Luke emphasizes about Jesus.',
      'Thank God for the witnesses who preserved the apostolic testimony, and pray for a settled confidence rooted in the text rather than in moods.',
    ],
    prayer:
      'Father, thank You for the trustworthy witness of the Gospel. As I read Luke, give me a firm and humble confidence in Your Son, and a heart ready to obey what I see in Him. Amen.',
    keyTerms: [
      {
        term: 'certainty',
        original: 'ἀσφάλεια',
        transliteration: 'asphaleia',
        strongs: 'G803',
        note: 'Firmness, security, certainty. In the New Testament it can describe physical safety or settled assurance. Luke uses it here for the reliable ground of the instructed faith.',
        source: blb('g803'),
      },
      {
        term: 'instructed',
        original: 'κατηχέω',
        transliteration: 'katēcheō',
        strongs: 'G2727',
        note: 'To instruct orally, to teach by word of mouth; the root behind the later word “catechism.” It implies Theophilus had already received structured teaching.',
        source: blb('g2727'),
      },
      {
        term: 'word',
        original: 'λόγος',
        transliteration: 'logos',
        strongs: 'G3056',
        note: 'Here “servants of the word” means those who carried the message of Jesus. The same term is used of Jesus Himself in John 1:1, though that is a different context and should not be read back into Luke 1:2.',
        source: blb('g3056'),
      },
    ],
  },
  {
    id: 'luke-02',
    number: 2,
    title: 'A Long Prayer and a Late Answer',
    titleAr: 'صلاة طويلة وإجابة متأخرة',
    reference: 'Luke 1:5–25',
    chapterStart: 1,
    verseStart: 5,
    chapterEnd: 1,
    verseEnd: 25,
    objective:
      'To see how God’s faithfulness meets human doubt, and how a long-awaited answer prepares the way for Christ.',
    context: [
      'The scene is set “in the days of Herod, king of Judea” — Herod the Great, who ruled from 37 to 4 BC. His reign included extensive building projects, including the temple complex, but also political brutality. Luke grounds the story in a real ruler and a real priestly order.',
      'Zechariah belongs to the division of Abijah (1 Chronicles 24:10). Priests served in rotating divisions. The lot that brought him into the sanctuary to burn incense was a once-in-a-lifetime privilege for many priests. The people waited outside in prayer, a picture of Israel’s longing.',
      'Elizabeth is described as barren and advanced in years — the same pattern found in Sarah, Rebekah, Hannah, and others. In Scripture, barrenness becomes a setting for God’s initiative, not a verdict on a person’s worth.',
    ],
    observations: [
      'Both Zechariah and Elizabeth are called “righteous before God, walking blamelessly” — their faithfulness does not exempt them from suffering.',
      'The angel’s first words are “Do not be afraid,” followed by “your prayer has been heard.” The prayer may have been long unanswered, but it was not unheard.',
      'The promised child has a name given by God, a vocation (“he will be great before the Lord”), and a prophetic role in the spirit and power of Elijah (Malachi 4:5).',
      'Zechariah’s response — “How shall I know this?” — is met with a sign, but also with a rebuke and a period of silence.',
    ],
    interpretation: [
      'The contrast between Zechariah’s question and Mary’s later question is often noted. Zechariah asks for a sign of certainty; Mary asks how the promise will be accomplished. The text does not present Zechariah as an unbeliever, but as a faithful man whose faith falters at the very moment of fulfillment. The consequence is not rejection: God still keeps His promise, and Zechariah will later speak in faith.',
      'John’s vocation is transitional. He is not the Christ; he is the forerunner. His abstention from wine and strong drink echoes Nazirite patterns (Numbers 6) and sets him apart for a prophetic task. “In the spirit and power of Elijah” points to Malachi’s promise of a messenger who prepares the way.',
      'The people outside are waiting — a detail easy to miss. God is at work in the hidden sanctuary while the congregation prays. Much of God’s faithfulness is like that.',
    ],
    theology: [
      'God hears prayer even when the answer is delayed. Delay is not absence, and barrenness is not punishment.',
      'God’s grace runs ahead of human weakness. Zechariah’s doubt does not cancel the promise; God’s faithfulness is the anchor, not the priest’s composure.',
      'God prepares His salvation through ordinary, faithful people who may never see the full outcome in their lifetime.',
    ],
    questions: [
      'What does the description of Zechariah and Elizabeth teach us about suffering and faithfulness?',
      'How does Zechariah’s doubt differ from outright unbelief? Where do you recognize his question in yourself?',
      'What long-awaited prayer do you need to keep bringing before God?',
      'How does John’s role as forerunner shape our understanding of Christian witness?',
    ],
    application: [
      'Name one prayer you have stopped bringing to God, and bring it again this week — without pretending to have more faith than you do.',
      'Ask God to help you trust His timing without interpreting delay as rejection.',
      'Consider how you can quietly prepare the way for someone else to meet Christ.',
    ],
    prayer:
      'Lord, You hear the prayers I have carried for years. When my faith wavers, keep Your promise steady. Teach me to wait without bitterness and to serve without needing to see the end. Amen.',
    keyTerms: [
      {
        term: 'blameless',
        original: 'ἄμεμπτος',
        transliteration: 'amemptos',
        strongs: 'G273',
        note: 'Without fault, not open to accusation. It describes covenant faithfulness and integrity; it does not mean sinless perfection (compare Philippians 3:6).',
        source: blb('g273'),
      },
      {
        term: 'spirit and power of Elijah',
        original: 'πνεύματι καὶ δυνάμει Ἠλίου',
        transliteration: 'pneumati kai dynamei Ēliou',
        strongs: 'G4151 / G1411',
        note: 'A phrase echoing Malachi 4:5 (Hebrew 3:23 in some versifications). It identifies John’s prophetic role, not a claim that John was Elijah reincarnated (see John 1:21).',
        source: blb('g4151'),
      },
    ],
  },
  {
    id: 'luke-03',
    number: 3,
    title: 'The Promise of the Son',
    titleAr: 'وعد الابن',
    reference: 'Luke 1:26–38',
    chapterStart: 1,
    verseStart: 26,
    chapterEnd: 1,
    verseEnd: 38,
    objective:
      'To behold the incarnation: the eternal Son takes human flesh through the willing obedience of a young woman, and nothing is impossible with God.',
    context: [
      'In the sixth month of Elizabeth’s pregnancy, Gabriel is sent to Nazareth in Galilee — a small, unremarkable town. Galilee was viewed with suspicion by some Judeans, and Nazareth was not a center of power or learning. God chooses an unlikely place for the announcement of the King.',
      'Mary is betrothed to Joseph, “of the house of David.” Betrothal was a binding covenant preceding the wedding; unfaithfulness during this period was serious. The Davidic line matters because God promised David an everlasting throne (2 Samuel 7:12–16; Isaiah 9:6–7).',
      'Gabriel appears in Daniel 8–9, where he explains visions concerning the course of history. The same messenger who spoke to Daniel now stands before a village girl.',
    ],
    observations: [
      'Gabriel greets Mary as “favored one” and says “the Lord is with you” — words that echo God’s assurance to Gideon (Judges 6:12) and to Israel (Isaiah 43:5).',
      'The child is named Jesus (Yeshua, “the Lord saves”), called “Son of the Most High,” given David’s throne, and described as reigning forever.',
      'Mary’s question, “How will this be, since I am a virgin?” concerns the means; the angel answers with the Spirit’s overshadowing and God’s power.',
      'Mary responds with submission: “Behold, I am the servant of the Lord; let it be to me according to your word.”',
    ],
    interpretation: [
      '“Favored one” is not a title of self-sufficiency. The verb behind it speaks of grace given freely. Mary is the recipient of favor, not the source of it. The angel’s assurance is not that her life will be easy — Simeon later tells her a sword will pierce her soul — but that God is with her.',
      'The language of “Son of the Most High” and “the throne of his father David” joins two streams of Old Testament expectation: royal messiahship and divine sonship. The virgin conception is presented as the act of the Holy Spirit, not as a mythological device. It is the means by which the eternal Son takes genuine human nature.',
      'Mary’s “let it be” is not passivity. It is the obedience of a servant who has heard the promise and consents to its cost. Luke holds together divine initiative and human response without explaining away either one.',
    ],
    theology: [
      'The incarnation is God’s initiative. Salvation comes from above, not from human achievement.',
      'Jesus is truly the Son of the Most High and truly the promised Davidic King. The Gospel’s identity claims are not added later; they are announced before His birth.',
      'God chooses the lowly. Mary’s place in the story is a sign of grace, not a platform for speculation.',
    ],
    perspectives:
      'Evangelical traditions differ in how they honor Mary. All who affirm the creeds confess the virgin conception; they differ over later Marian doctrine and devotional practice. Luke’s text gives Mary a unique, blessed role and keeps the focus on the child she bears.',
    questions: [
      'What does Gabriel’s greeting reveal about grace and human merit?',
      'How do the titles “Son of the Most High” and “Son of David” shape your understanding of Jesus?',
      'What would it mean for you to say “let it be to me according to your word” in a costly area of life?',
      'Where are you tempted to believe that God can only work through impressive people or places?',
    ],
    application: [
      'Pray Mary’s words slowly, not as a slogan but as a real surrender of one specific area of your life.',
      'Identify a place where you feel too ordinary to be used by God, and offer it to Him.',
      'Read 2 Samuel 7:12–16 and Isaiah 9:6–7 alongside this passage, noting how the promises converge.',
    ],
    prayer:
      'Lord, nothing is impossible with You. Form in me the humble, willing obedience of Mary, and keep my eyes on the Son who took flesh for my salvation. Amen.',
    keyTerms: [
      {
        term: 'favored one',
        original: 'κεχαριτωμένη',
        transliteration: 'kecharitōmenē',
        strongs: 'G5487',
        note: 'A perfect passive participle of charitoō, “to bestow grace/favor.” It describes one who has received grace; it is not a claim that Mary possessed grace inherently.',
        source: blb('g5487'),
      },
      {
        term: 'virgin',
        original: 'παρθένος',
        transliteration: 'parthenos',
        strongs: 'G3933',
        note: 'A virgin, an unmarried young woman. The term and the narrative context (Mary’s question in v. 34) indicate that no human father is in view.',
        source: blb('g3933'),
      },
      {
        term: 'overshadow',
        original: 'ἐπισκιάζω',
        transliteration: 'episkiazō',
        strongs: 'G1982',
        note: 'To cast a shadow over, to cover. It echoes the cloud of God’s presence over the tabernacle (Exodus 40:34–35), suggesting divine presence and protection rather than physical description.',
        source: blb('g1982'),
      },
    ],
  },
  {
    id: 'luke-04',
    number: 4,
    title: 'The Song of the Lowly',
    titleAr: 'نشيد المتواضعين',
    reference: 'Luke 1:39–56',
    chapterStart: 1,
    verseStart: 39,
    chapterEnd: 1,
    verseEnd: 56,
    objective:
      'To hear Mary’s praise and learn that God’s mercy lifts the humble, scatters the proud, and keeps His covenant promises.',
    context: [
      'Mary travels to the hill country of Judah to visit Elizabeth. The journey from Nazareth would have taken several days. The meeting of the two mothers becomes the first Spirit-filled celebration of the Messiah’s presence.',
      'Elizabeth’s blessing and the child’s leap echo the Old Testament pattern of joyful recognition (2 Samuel 6:16, where David leaps before the ark). The presence of the Lord brings joy, even in hidden places.',
      'Mary’s song, often called the Magnificat from the Latin “magnifies,” is saturated in Hannah’s prayer (1 Samuel 2:1–10), the Psalms, and the prophets. It is not a private poem only; it is Israel’s Scripture prayed in a new key.',
    ],
    observations: [
      'Elizabeth is filled with the Holy Spirit and calls Mary “blessed among women” and “the mother of my Lord.”',
      'Mary’s soul magnifies the Lord and her spirit rejoices in “God my Savior” — she speaks as one who needs saving grace.',
      'The song alternates between personal mercy and social reversal: the proud scattered, the humble exalted, the hungry filled, the rich sent away empty.',
      'The ending grounds everything in God’s covenant with Abraham — “forever.”',
    ],
    interpretation: [
      'The Magnificat is not a political program, but it is deeply social. God’s reign confronts pride, exploitation, and self-sufficiency. The song does not say that every poor person is righteous or every rich person wicked; it says that God’s mercy is toward those who fear Him and that human status cannot secure His favor.',
      'The aorist verbs can portray God’s action as accomplished in His decisive intervention. Mary sings as one who has already seen the meaning of the child in her womb. Faith sings before the evidence is complete.',
      '“God my Savior” is a crucial phrase. Mary is not presented as a co-redeemer or as immune from the need for grace. She is a believer rejoicing in the salvation God is bringing.',
    ],
    theology: [
      'God’s mercy is covenantal and personal. It extends to generations and to individuals.',
      'Grace reverses human calculations. The proud are scattered; the humble are lifted. This is the logic of the cross in seed form.',
      'True worship remembers. Mary’s song connects present mercy to ancient promises, teaching the church to read its life inside the Bible’s story.',
    ],
    perspectives:
      'Marian devotion differs widely among traditions. Luke’s emphasis falls on God’s action and Mary’s faith-filled praise. Catholic and Protestant readers can agree on the text while differing on later doctrine; the song itself directs worship to the Lord.',
    questions: [
      'Where do you see pride and humility at work in Mary’s song — and in your own life?',
      'What does it mean to rejoice in “God my Savior” before you see the full outcome?',
      'How should the reversal theme shape the way you treat people with less power or status?',
      'Which covenant promise do you most need to remember this week?',
    ],
    application: [
      'Write your own short Magnificat: name three specific mercies of God, then one area where you need Him to humble your pride.',
      'Choose one practical act of generosity toward someone who cannot repay you.',
      'Pray the Magnificat aloud, and let its vision of justice shape a concrete decision.',
    ],
    prayer:
      'My soul magnifies You, Lord. Scatter the pride in me, lift the lowly, feed the hungry, and keep Your covenant mercy alive in my generation. Amen.',
    keyTerms: [
      {
        term: 'magnify',
        original: 'μεγαλύνω',
        transliteration: 'megarynō',
        strongs: 'G3170',
        note: 'To make great, to extol, to declare great. It does not mean making God larger in Himself, but proclaiming His greatness.',
        source: blb('g3170'),
      },
      {
        term: 'mercy',
        original: 'ἔλεος',
        transliteration: 'eleos',
        strongs: 'G1656',
        note: 'Compassion shown to the needy; in Luke it is closely tied to covenant faithfulness. The phrase “mercy to those who fear him” echoes Psalm 103:11–17.',
        source: blb('g1656'),
      },
    ],
  },
  {
    id: 'luke-05',
    number: 5,
    title: 'The Dawn from on High',
    titleAr: 'الفجر من العلاء',
    reference: 'Luke 1:57–80',
    chapterStart: 1,
    verseStart: 57,
    chapterEnd: 1,
    verseEnd: 80,
    objective:
      'To see God’s faithfulness in John’s birth and to understand the saving purpose announced in Zechariah’s prophecy.',
    context: [
      'The birth of John fulfills the angel’s word. On the eighth day, at circumcision, the child is named. Naming was significant in Israel, and the name “John” means “the Lord is gracious” — a fitting summary of the story.',
      'Zechariah’s silence ends when he obeys. His first Spirit-filled words are not about his own vindication but about God’s visitation and redemption. The Benedictus (“Blessed be…”) is a prophetic psalm of salvation.',
      'The song moves from national deliverance to covenantal faithfulness to the mission of the child: to prepare the way, to give knowledge of salvation through forgiveness, and to guide feet into peace.',
    ],
    observations: [
      'The neighbors and relatives fear, and the report spreads through the hill country — the birth is recognized as God’s doing.',
      'Zechariah blesses God for “visiting and redeeming his people” and raising up a “horn of salvation” in David’s house.',
      'The prophecy links salvation with the forgiveness of sins and describes God’s mercy as “tender” (literally, the compassion of our God).',
      'John is called “prophet of the Most High” and will go before the Lord to prepare His ways.',
    ],
    interpretation: [
      'The “horn of salvation” is an image of strength and victory (Psalm 18:2; 1 Samuel 2:10). It does not refer to a military conqueror in the ordinary sense; the salvation described here is covenant faithfulness, forgiveness, and peace.',
      'Zechariah’s prophecy is fulfilled in two stages: John prepares the way, and Jesus accomplishes redemption. The “dawn from on high” is a messianic image drawn from Isaiah 60 and Malachi 4. Light in darkness and the shadow of death is the language of hope for those who cannot save themselves.',
      'John’s wilderness life is not eccentricity for its own sake. It signals the prophetic vocation and the transition from the old order to the new. He is great, but the least in the kingdom is greater (Luke 7:28) — not because John was faithless, but because the kingdom’s fullness comes with Christ.',
    ],
    theology: [
      'God remembers His covenant. The birth of John is a sign that the promises to Abraham and David are not forgotten.',
      'Salvation is by forgiveness of sins, not by national identity or ritual. Zechariah’s song defines the mission clearly.',
      'God’s light shines on those in darkness. The Gospel is hope for the helpless, not a reward for the self-sufficient.',
    ],
    questions: [
      'What does Zechariah’s first response after his silence reveal about his heart?',
      'How does this prophecy connect forgiveness with peace?',
      'Where do you need the “dawn from on high” to break into darkness right now?',
      'What does John’s role teach us about preparing the way for others?',
    ],
    application: [
      'Write down one specific way God has been faithful to you over the past year; thank Him for it.',
      'Ask whether there is anyone you need to lead toward peace rather than toward your own agenda.',
      'Pray for those you know who are walking in darkness, naming them before God.',
    ],
    prayer:
      'Blessed are You, Lord God of Israel, for You have visited and redeemed Your people. Let Your tender mercy shine on the dark places of my life and guide my feet into the way of peace. Amen.',
    keyTerms: [
      {
        term: 'redemption',
        original: 'λύτρωσις',
        transliteration: 'lytrōsis',
        strongs: 'G3085',
        note: 'Release secured by payment; deliverance. In Luke it describes God’s saving visitation, fulfilled in Christ (Luke 2:38; cf. Ephesians 1:7).',
        source: blb('g3085'),
      },
      {
        term: 'dawn',
        original: 'ἀνατολή',
        transliteration: 'anatolē',
        strongs: 'G395',
        note: 'A rising, especially of the sun; the east. Used here for the messianic light from on high, echoing Isaiah 60:1–2 and Malachi 4:2.',
        source: blb('g395'),
      },
      {
        term: 'tender mercy',
        original: 'σπλάγχνα ἐλέους',
        transliteration: 'splangchna eleous',
        strongs: 'G4697 / G1656',
        note: 'Literally “bowels of mercy,” an idiom for deep compassion. The Greek term refers to the inner organs once thought to be the seat of strong emotion.',
        source: blb('g4697'),
      },
    ],
  },
  {
    id: 'luke-06',
    number: 6,
    title: 'Good News of Great Joy',
    titleAr: 'بشارة فرح عظيم',
    reference: 'Luke 2:1–20',
    chapterStart: 2,
    verseStart: 1,
    chapterEnd: 2,
    verseEnd: 20,
    objective:
      'To celebrate the birth of the Savior and to see how God announces His greatest gift to ordinary, watchful people.',
    context: [
      'Luke anchors the birth in the reign of Caesar Augustus (27 BC–AD 14) and a census associated with Quirinius, governor of Syria. The precise date and nature of this census are debated because the known census under Quirinius took place around AD 6, after Herod the Great’s death. Proposed solutions include an earlier census, a different administrative period, or a translation nuance. Luke’s theological point does not rest on resolving the question, but the historical claim is part of his account.',
      'Bethlehem, “the city of David,” was small but significant (Micah 5:2). The mention of David’s city ties the birth to the promises of a Davidic shepherd-king.',
      'Shepherds were often poor and socially marginal, yet they were also associated with David and with the hope of a coming shepherd. The angelic announcement comes to them first, not to the powerful.',
    ],
    observations: [
      'The decree moves a family from Nazareth to Bethlehem, fulfilling the location of the Messiah’s birth.',
      'The sign given is not a palace or a crown but a baby wrapped in swaddling cloths and lying in a manger.',
      'The angel calls the child “a Savior, who is Christ the Lord” — three weighty titles in one sentence.',
      'The heavenly host praises God for glory and peace; the shepherds respond with haste, witness, and worship.',
    ],
    interpretation: [
      '“Good news of great joy” is gospel language. The birth is not merely a private blessing; it is public announcement of God’s saving action for “all the people.” Luke’s Gospel will show that this includes Gentiles, outsiders, and sinners.',
      'The manger is a sign of humility and accessibility. The Savior is not hidden behind privilege. The shepherds can find Him because the sign is ordinary enough for them to recognize.',
      '“Peace on earth” is not a promise that all conflict will cease immediately. It is the peace of God’s favor resting on those who receive His Son. The translation and meaning of “good will” (eudokia) are debated: it may refer to God’s good pleasure or to human goodwill. The context of praise favors God’s saving favor.',
    ],
    theology: [
      'God enters human history in weakness, not in spectacle. The incarnation reveals the character of God’s power: self-giving love.',
      'The Savior is for all people. The announcement to shepherds anticipates the Gospel’s reach to the margins.',
      'Worship is the right response to revelation. The shepherds move from fear to joy to testimony.',
    ],
    perspectives:
      'The census chronology remains a genuine historical question. Evangelical scholars hold different proposed solutions; honesty requires acknowledging the difficulty rather than inventing evidence. The textual and theological claims of the passage remain clear.',
    questions: [
      'Why is the manger an appropriate sign for the Savior?',
      'What does the shepherds’ response teach us about receiving and sharing good news?',
      'How does the title “Christ the Lord” shape your understanding of Jesus’ identity?',
      'Where do you need to hear “do not be afraid” this Christmas season?',
    ],
    application: [
      'Read the passage aloud, imagining you are among the shepherds. Write down what you would have felt.',
      'Share one specific reason for joy in Christ with someone this week — simply and without pressure.',
      'Spend five minutes in worship, using the angels’ words as your own.',
    ],
    prayer:
      'Lord Jesus, You came in humility to save. Fill me with the joy of the shepherds, and make me a faithful witness to the peace You bring. Amen.',
    keyTerms: [
      {
        term: 'good news',
        original: 'εὐαγγελίζομαι',
        transliteration: 'euangelizomai',
        strongs: 'G2097',
        note: 'To announce good news, especially the good news of God’s saving action. The noun euangelion gives us “evangelism.”',
        source: blb('g2097'),
      },
      {
        term: 'Savior',
        original: 'σωτήρ',
        transliteration: 'sōtēr',
        strongs: 'G4990',
        note: 'One who saves or delivers. In the Greco-Roman world the title was used of gods and rulers; Luke applies it to Jesus in the fullest sense.',
        source: blb('g4990'),
      },
      {
        term: 'Christ',
        original: 'χριστός',
        transliteration: 'christos',
        strongs: 'G5547',
        note: 'Anointed one, the Greek equivalent of Hebrew mashiach (Messiah). It is a title before it becomes a name.',
        source: blb('g5547'),
      },
    ],
  },
  {
    id: 'luke-07',
    number: 7,
    title: 'A Light for the Nations',
    titleAr: 'نور للأمم',
    reference: 'Luke 2:21–40',
    chapterStart: 2,
    verseStart: 21,
    chapterEnd: 2,
    verseEnd: 40,
    objective:
      'To see Jesus presented in the temple as the fulfillment of the Law and the hope of both Israel and the nations, and to learn from Simeon and Anna what patient faith looks like.',
    context: [
      'After eight days, Jesus is circumcised and named. Then comes the purification of Mary (Leviticus 12) and the presentation of the firstborn (Exodus 13:2, 11–16). The offering of two turtledoves or pigeons indicates a modest family means (Leviticus 12:8).',
      'Simeon is described as righteous and devout, waiting for the “consolation of Israel.” The phrase echoes Isaiah’s comfort for a bruised people. Anna, a prophetess from the tribe of Asher, has spent decades in fasting and prayer. Both are elderly, faithful, and led by the Spirit.',
      'The temple setting matters. Jesus is brought into the house of God and recognized there, but the prophets announce that He will be a light beyond Israel’s boundaries.',
    ],
    observations: [
      'Simeon takes the child in his arms and blesses God: “my eyes have seen your salvation.”',
      'Salvation is described as “a light for revelation to the Gentiles” and “glory to your people Israel.”',
      'Simeon blesses Mary but also warns of a sword and of opposition: the child is appointed for the fall and rising of many.',
      'Anna speaks of the child to all who were waiting for redemption, and the family returns to Nazareth where Jesus grows in wisdom and grace.',
    ],
    interpretation: [
      'Simeon’s song is a hinge in Luke’s Gospel. It joins Israel’s hope with the nations’ inclusion. The universal scope of salvation is not a later addition; it is announced at the beginning.',
      'The sword that will pierce Mary’s soul anticipates the passion. The joy of the incarnation is not detached from suffering. Simeon sees both the glory and the cost.',
      'Anna’s presence is significant. Luke repeatedly gives women a prominent place in the Gospel’s witness. Her decades of prayer and fasting are not wasted; they culminate in recognition and proclamation.',
    ],
    theology: [
      'Jesus fulfills the Law and the Prophets. He is brought to the temple in obedience, and He is recognized as the temple’s true hope.',
      'Salvation is both personal and global: light for Gentiles, glory for Israel. God’s covenant faithfulness is not narrowed to one people.',
      'Faithful waiting is active. Simeon and Anna model prayer, hope, and readiness.',
    ],
    questions: [
      'What does Simeon teach us about recognizing Christ in the ordinary practices of faith?',
      'Why is it significant that salvation is described as light for the Gentiles?',
      'How can joy and suffering coexist, as they do in Simeon’s words to Mary?',
      'What would it look like to grow in wisdom and grace as Jesus did?',
    ],
    application: [
      'Spend time in prayer for someone who has been waiting a long time for God to act.',
      'Practice a small act of obedience in worship this week, even if it feels ordinary.',
      'Write a short prayer in the spirit of Simeon: “Lord, now let your servant go in peace…”',
    ],
    prayer:
      'Lord, let me see Your salvation clearly and wait for You faithfully. Make my life a place where Your light is welcomed and shared. Amen.',
    keyTerms: [
      {
        term: 'consolation',
        original: 'παράκλησις',
        transliteration: 'paraklēsis',
        strongs: 'G3874',
        note: 'Encouragement, comfort, consolation. The “consolation of Israel” is the hope of God’s promised deliverance, echoing Isaiah 40:1.',
        source: blb('g3874'),
      },
      {
        term: 'redemption',
        original: 'λύτρωσις',
        transliteration: 'lytrōsis',
        strongs: 'G3085',
        note: 'Deliverance or release. Anna speaks to those waiting for the redemption of Jerusalem — a hope fulfilled in Christ and still awaiting its consummation.',
        source: blb('g3085'),
      },
    ],
  },
  {
    id: 'luke-08',
    number: 8,
    title: 'The Boy in His Father’s House',
    titleAr: 'الصبي في بيت أبيه',
    reference: 'Luke 2:41–52',
    chapterStart: 2,
    verseStart: 41,
    chapterEnd: 2,
    verseEnd: 52,
    objective:
      'To understand the unique identity of Jesus as the Son of the Father, and to see His real human growth and submission.',
    context: [
      'Jewish families often traveled to Jerusalem for Passover. At twelve, Jesus is nearing the age of religious responsibility. The journey from Nazareth to Jerusalem was about 90 miles and normally made in groups, which explains why Mary and Joseph did not notice His absence immediately.',
      'The temple courts were a place of teaching and debate. Jesus is found among the teachers, listening and asking questions. Luke notes that all who heard Him were amazed at His understanding.',
      'The phrase “in my Father’s house” translates a Greek expression that can also mean “about my Father’s business.” The ambiguity is real; both ideas may be present.',
    ],
    observations: [
      'Jesus is genuinely human: He grows, learns, asks questions, and is subject to His parents.',
      'He calls God “my Father” — a distinct filial claim, even at twelve.',
      'His parents do not understand, and Mary treasures the words in her heart.',
      'The passage ends with growth in wisdom and stature and in favor with God and people.',
    ],
    interpretation: [
      'This is one of the few windows into Jesus’ childhood. It does not satisfy every curiosity, but it establishes two truths: Jesus is conscious of a unique relationship with the Father, and He lives in ordinary obedience to His earthly parents.',
      'The “Father’s house” scene is not rebellion. Jesus returns home and is submissive. His identity does not excuse Him from the duties of family life; it deepens them.',
      'Mary’s question is the question of every parent who has ever lost a child in a crowd, but it is also the question of a disciple confronting the mystery of who Jesus is. Luke lets the tension stand.',
    ],
    theology: [
      'Jesus is truly the Son of God, not merely a good teacher who later became divine.',
      'Jesus is truly human. His growth is real, not a performance.',
      'Obedience and identity belong together. Knowing who we are in God does not free us from humble obedience in daily life.',
    ],
    questions: [
      'What does this passage reveal about Jesus’ self-understanding at twelve?',
      'How does Jesus’ submission to Mary and Joseph challenge your view of obedience?',
      'Where do you find it hard to trust that God is at work in a season of hidden growth?',
      'What does it mean to grow “in favor with God and man”?',
    ],
    application: [
      'Identify one area where you are tempted to think your identity in Christ excuses disobedience; repent and take one practical step.',
      'Ask God for a season of quiet growth rather than visible recognition.',
      'If you are a parent or mentor, make space for honest questions without panic.',
    ],
    prayer:
      'Father, thank You for the Son who grew in wisdom and obeyed. Teach me to live as Your child with humility, patience, and faithful obedience. Amen.',
    keyTerms: [
      {
        term: 'my Father’s house',
        original: 'ἐν τοῖς τοῦ πατρός μου',
        transliteration: 'en tois tou patros mou',
        strongs: 'G3962',
        note: 'Literally “in the things of my Father” or “in my Father’s [house].” The expression can refer to the temple or to the Father’s concerns; the ambiguity is often noted.',
        source: blb('g3962'),
      },
    ],
  },
  {
    id: 'luke-09',
    number: 9,
    title: 'Prepare the Way',
    titleAr: 'هيّئوا الطريق',
    reference: 'Luke 3:1–22',
    chapterStart: 3,
    verseStart: 1,
    chapterEnd: 3,
    verseEnd: 22,
    objective:
      'To understand repentance as a changed life, and to see Jesus identified as the beloved Son who will baptize with the Holy Spirit.',
    context: [
      'Luke dates John’s ministry with remarkable precision: Tiberius Caesar, Pontius Pilate, Herod Antipas, Philip, Lysanias, Annas, and Caiaphas. This is the world of first-century Palestine, under Roman authority and divided Jewish leadership.',
      'John appears in the wilderness, the setting of Israel’s formation and prophetic expectation. His clothing and diet evoke Elijah (2 Kings 1:8). His baptism is a public sign of repentance and cleansing, preparing people for the coming Lord.',
      'Isaiah 40:3–5 is applied to John: a voice crying in the wilderness, preparing the way. Luke extends the quotation to include the filling of valleys and the lowering of mountains — a dramatic image of God’s salvation making a road for His people.',
    ],
    observations: [
      'The “word of God came to John” — the prophetic formula, not a private inspiration.',
      'John’s baptism is “of repentance for the forgiveness of sins,” and his preaching demands concrete fruit.',
      'The crowds, tax collectors, and soldiers each ask “What shall we do?” and receive specific ethical instructions.',
      'John insists he is not the Christ; the mightier one will baptize with the Holy Spirit and fire.',
      'At Jesus’ baptism, heaven opens, the Spirit descends like a dove, and the Father speaks: “You are my beloved Son.”',
    ],
    interpretation: [
      'Repentance in Luke is not merely regret. It produces a changed posture toward possessions, power, and truth. The tax collectors are not told to quit their profession but to stop extorting; soldiers are not told to desert but to stop abusing power. The Gospel transforms vocations from within.',
      'John’s “baptism of repentance” is preparatory. The coming one will bring a deeper cleansing: the Holy Spirit and fire. Fire can purify as well as judge; the context of winnowing suggests both.',
      'The baptism of Jesus raises a question: why would the sinless Son submit to a baptism of repentance? Jesus identifies with the people He came to save. He enters the water as their representative, and the Father’s voice confirms His identity before His public ministry begins.',
    ],
    theology: [
      'Repentance is an integral part of the Gospel, not a threat added to grace.',
      'God’s salvation is a leveling work: the proud are brought low, the lowly lifted, and a way is made for the lost.',
      'The Trinity is present at the baptism: the Son in the water, the Spirit descending, the Father speaking.',
    ],
    questions: [
      'What “fruit of repentance” would be visible in your own life right now?',
      'Why is it significant that John gives different instructions to different groups?',
      'What does Jesus’ baptism reveal about His identification with sinners?',
      'How does the Father’s voice at the baptism shape your understanding of Jesus’ mission?',
    ],
    application: [
      'Name one concrete change that repentance requires in your habits, relationships, or work.',
      'Pray for those in power in your community, that they would act with justice and humility.',
      'Read Isaiah 40:1–11 and notice how the promise of comfort and the call to prepare the way belong together.',
    ],
    prayer:
      'Lord, produce in me the fruit of repentance. Thank You that Jesus stood with sinners and that Your Spirit still cleanses and renews. Amen.',
    keyTerms: [
      {
        term: 'repentance',
        original: 'μετάνοια',
        transliteration: 'metanoia',
        strongs: 'G3341',
        note: 'A change of mind that leads to a change of life; turning from sin toward God. It is not merely feeling sorry.',
        source: blb('g3341'),
      },
      {
        term: 'forgiveness',
        original: 'ἄφεσις',
        transliteration: 'aphesis',
        strongs: 'G859',
        note: 'Release, cancellation, pardon. Used of the forgiveness of sins and of the release of captives (Luke 4:18).',
        source: blb('g859'),
      },
      {
        term: 'beloved',
        original: 'ἀγαπητός',
        transliteration: 'agapētos',
        strongs: 'G27',
        note: 'Beloved, dearly loved. The Father’s words echo Psalm 2:7 and Isaiah 42:1, joining royal and servant themes.',
        source: blb('g27'),
      },
    ],
  },
  {
    id: 'luke-10',
    number: 10,
    title: 'A Genealogy of Grace',
    titleAr: 'سلسلة نسب النعمة',
    reference: 'Luke 3:23–38',
    chapterStart: 3,
    verseStart: 23,
    chapterEnd: 3,
    verseEnd: 38,
    objective:
      'To see Jesus as the true Son of Adam and Son of God, standing at the head of a renewed humanity.',
    context: [
      'Ancient genealogies established identity, inheritance, and legitimacy. Luke traces Jesus’ ancestry back through David, Abraham, Noah, Seth, and Adam — all the way to “son of God.”',
      'Luke’s genealogy differs significantly from Matthew’s. Matthew traces Joseph’s line through Solomon; Luke may trace a different line (perhaps through Nathan) or Mary’s ancestry. The exact solution is debated, and no single explanation commands universal assent.',
      'The placement is also significant. Immediately after the baptism and the Father’s declaration, Luke gives the family tree. The identity announced from heaven is then traced through human history.',
    ],
    observations: [
      'Luke explicitly calls this the genealogy of Joseph, “as was supposed” — a phrase that leaves room for the virgin conception.',
      'The list includes not only patriarchs and kings but also women, Gentiles, and figures with complicated stories in the wider biblical narrative.',
      'It ends with Adam, “the son of God,” rather than with Abraham. This universal horizon matches Luke’s concern for all nations.',
      'The genealogy spans from Jesus back to creation, framing Him as the representative of humanity.',
    ],
    interpretation: [
      'Matthew’s genealogy moves forward from Abraham to Jesus; Luke’s moves backward from Jesus to Adam. Matthew emphasizes Jesus as the fulfillment of Jewish hope; Luke emphasizes Him as the Savior of all humanity. The two are complementary, even if the details are difficult to reconcile.',
      'The phrase “son of God” at the end does not mean Adam was divine. It identifies Adam as God’s created son, the first human. Jesus is the true and faithful Son who succeeds where Adam failed.',
      'The inclusion of flawed people in the line is a quiet Gospel statement: God’s plan runs through real human history, with all its failures, and His grace is not embarrassed by it.',
    ],
    theology: [
      'Jesus is fully human, descended from Adam, and fully the Son of God.',
      'God’s redemption is for the whole human family, not only for one ethnic group.',
      'God’s providence works through generations, including people whose stories are messy and unresolved.',
    ],
    perspectives:
      'The relationship between Luke’s and Matthew’s genealogies is a longstanding puzzle. Proposed solutions include different lines (legal vs. biological), levirate marriage, or Mary’s descent. It is appropriate to say that the text is clear about Jesus’ Davidic and Adamic identity while the precise reconstruction remains debated.',
    questions: [
      'Why does Luke trace Jesus’ line all the way to Adam?',
      'What comfort do you find in the imperfections of Jesus’ human ancestors?',
      'How does Jesus being the “second Adam” shape your understanding of the Gospel?',
      'What does it mean for your family story to be part of God’s larger story?',
    ],
    application: [
      'Thank God for the ordinary and imperfect people who have shaped your faith.',
      'Pray for a family member or friend who feels disqualified by their past.',
      'Read Romans 5:12–21 alongside this genealogy and note the Adam–Christ contrast.',
    ],
    prayer:
      'Lord Jesus, You entered our family tree and carried our history. Thank You for becoming one of us, and for opening a new humanity in Yourself. Amen.',
  },
  {
    id: 'luke-11',
    number: 11,
    title: 'The Temptation in the Wilderness',
    titleAr: 'التجربة في البرية',
    reference: 'Luke 4:1–13',
    chapterStart: 4,
    verseStart: 1,
    chapterEnd: 4,
    verseEnd: 13,
    objective:
      'To learn from Jesus how Scripture defeats temptation and how sonship is lived in trust and obedience rather than spectacle.',
    context: [
      'Immediately after His baptism, Jesus is led by the Spirit into the wilderness. The Spirit’s presence does not remove testing; it accompanies Jesus into it.',
      'Forty days echoes Israel’s forty years in the wilderness (Deuteronomy 8:2) and Moses’ forty days on Sinai (Exodus 34:28). Where Israel failed, Jesus remains faithful.',
      'The devil quotes Scripture in the second and third temptations, showing that knowing verses is not enough; the text must be understood in context.',
    ],
    observations: [
      'Each temptation attacks Jesus’ identity: “If you are the Son of God…”',
      'The first temptation is about appetite and self-provision; the second about power and worship; the third about testing God’s protection.',
      'Jesus answers each with Deuteronomy: 8:3; 6:13; 6:16.',
      'The devil departs “until an opportune time” — the conflict is not over.',
    ],
    interpretation: [
      'The temptations are not merely about bread, kingdoms, or a jump from the temple. They are about the shape of Jesus’ messiahship. Will He use divine power for Himself, seize political authority by compromise, or demand a spectacular sign? He chooses the path of the suffering servant.',
      'Jesus’ use of Scripture is instructive. He does not trade verses with the devil; He understands the whole counsel of God. The devil’s citation of Psalm 91 is technically accurate but contextually misleading. Scripture must be read in context, not manipulated for a desired outcome.',
      'Jesus’ victory is real, but it is not the end of temptation. Luke notes the devil’s departure “until an opportune time,” and the passion will be that time. The wilderness prepares Him for Gethsemane.',
    ],
    theology: [
      'Jesus is the faithful Son who succeeds where Israel and Adam failed.',
      'The Spirit leads into testing, not around it. Trials can be part of God’s refining work.',
      'Scripture is our weapon, but only when rightly understood and obeyed.',
    ],
    questions: [
      'Which of the three temptations do you find most familiar in your own life?',
      'How does Jesus’ response to the devil’s use of Psalm 91 teach us to read Scripture carefully?',
      'What does it mean to trust God’s provision without demanding signs?',
      'Where might the Spirit be leading you into a difficult but formative season?',
    ],
    application: [
      'Identify one area where you are tempted to use power, appetite, or spectacle to secure your identity. Bring it to God.',
      'Memorize one of Jesus’ three responses and use it when temptation comes.',
      'Read Psalm 91 in full and note how its promises are meant to be held together with the whole Bible.',
    ],
    prayer:
      'Lord Jesus, You faced temptation and did not falter. Strengthen me by Your Spirit to trust the Father, obey the Word, and refuse the shortcuts that compromise my soul. Amen.',
    keyTerms: [
      {
        term: 'tempt',
        original: 'πειράζω',
        transliteration: 'peirazō',
        strongs: 'G3985',
        note: 'To test, try, or tempt. The same word can describe God testing His people and Satan soliciting evil. Context determines the sense.',
        source: blb('g3985'),
      },
      {
        term: 'worship',
        original: 'προσκυνέω',
        transliteration: 'proskyneō',
        strongs: 'G4352',
        note: 'To bow down, to reverence, to worship. Jesus quotes Deuteronomy 6:13 to reserve ultimate allegiance for God alone.',
        source: blb('g4352'),
      },
    ],
  },
  {
    id: 'luke-12',
    number: 12,
    title: 'Rejected at Home',
    titleAr: 'مرفوض في وطنه',
    reference: 'Luke 4:14–30',
    chapterStart: 4,
    verseStart: 14,
    chapterEnd: 4,
    verseEnd: 30,
    objective:
      'To see Jesus announce His Spirit-anointed mission and to confront the scandal of grace that reaches beyond the expected boundaries.',
    context: [
      'Jesus returns to Galilee “in the power of the Spirit,” and news spreads. In Nazareth, He reads from Isaiah in the synagogue. The Isaiah scroll combines 61:1–2 with echoes of 58:6; the language of good news to the poor, release to captives, sight to the blind, and liberty to the oppressed is programmatic for Luke’s Gospel.',
      'The synagogue service included prayer, Scripture reading, and exposition. Jesus stands to read and sits to teach. The initial response is admiration; the turn comes when He applies the text to Himself and names the crowd’s unbelief.',
      'The examples of Elijah and Elisha — a widow in Sidon and Naaman the Syrian — are deliberate: God’s grace has often gone to outsiders when insiders refused it.',
    ],
    observations: [
      'Jesus claims “Today this Scripture has been fulfilled in your hearing” — a direct messianic claim.',
      'The crowd wonders at His gracious words but identifies Him as Joseph’s son, resisting His authority.',
      'Jesus anticipates their demand for signs and cites two Old Testament stories of grace to Gentiles.',
      'The crowd becomes violent, but Jesus passes through their midst and continues His mission.',
    ],
    interpretation: [
      'The Nazareth sermon is a mission statement. Jesus comes to the poor, the captive, the blind, and the oppressed. This is not only spiritual language, though it includes spiritual need; Luke’s Gospel will show concrete concern for the marginalized.',
      'The proverb “Physician, heal yourself” is a demand for proof on the crowd’s terms. Jesus refuses to perform for approval. The rejection at Nazareth anticipates the wider rejection that will culminate in Jerusalem.',
      'The violence of the crowd is striking. Grace that includes outsiders provokes resistance from those who assumed they had exclusive claim. The passage invites every reader to examine their own sense of entitlement.',
    ],
    theology: [
      'Jesus is the Spirit-anointed servant of Isaiah’s vision.',
      'God’s grace is free and therefore scandalous; it cannot be controlled by ethnic or religious privilege.',
      'Rejection does not thwart God’s plan. Jesus moves on, and the mission continues.',
    ],
    questions: [
      'What does the Isaiah quotation reveal about the scope of Jesus’ mission?',
      'Why does grace to outsiders provoke such hostility?',
      'Where might you be resisting Jesus because He does not meet your expectations?',
      'How can your community reflect the breadth of God’s welcome?',
    ],
    application: [
      'Identify someone you have unconsciously treated as outside God’s reach, and pray for them specifically.',
      'Serve someone who cannot repay you or enhance your reputation.',
      'Read Isaiah 61:1–3 and write down which phrase you most need to hear today.',
    ],
    prayer:
      'Lord, Your grace is wider than my comfort. Free me from entitlement, and send me to the poor, the bound, and the overlooked with Your good news. Amen.',
    keyTerms: [
      {
        term: 'good news',
        original: 'εὐαγγελίζω',
        transliteration: 'euangelizō',
        strongs: 'G2097',
        note: 'To announce good news. In Isaiah 61 the announcement is concrete: good news to the poor, healing, liberty, and comfort.',
        source: blb('g2097'),
      },
      {
        term: 'liberty',
        original: 'ἄφεσις',
        transliteration: 'aphesis',
        strongs: 'G859',
        note: 'Release, forgiveness, remission. The same word is used for the forgiveness of sins, tying social release to spiritual pardon.',
        source: blb('g859'),
      },
    ],
  },
  {
    id: 'luke-13',
    number: 13,
    title: 'Authority in Capernaum',
    titleAr: 'سلطان في كفرناحوم',
    reference: 'Luke 4:31–44',
    chapterStart: 4,
    verseStart: 31,
    chapterEnd: 4,
    verseEnd: 44,
    objective:
      'To recognize the unique authority of Jesus over teaching, demons, and disease — and to see His commitment to preach the kingdom everywhere.',
    context: [
      'Capernaum, a fishing town on the Sea of Galilee, becomes Jesus’ base in Galilee. It had a synagogue and was a crossroads of trade. The people were not elite, but they were religiously engaged.',
      'The exorcism is the first recorded in Luke. The demon’s cry, “I know who you are — the Holy One of God,” is a confession, but Jesus silences it. His identity will be revealed on His terms, not through the testimony of unclean spirits.',
      'Simon’s mother-in-law’s healing and the evening crowd show the scope of Jesus’ compassion. The next morning, He withdraws to a desolate place to pray, then insists on moving to other towns.',
    ],
    observations: [
      'The crowd is astonished because Jesus teaches “with authority,” unlike the scribes.',
      'The demon recognizes Jesus’ holiness, but Jesus rebukes it and commands silence.',
      'Jesus heals Simon’s mother-in-law, who immediately serves; many others are healed at sunset.',
      'Jesus says, “I must preach the good news of the kingdom of God to the other towns as well; for I was sent for this purpose.”',
    ],
    interpretation: [
      'Authority is the key theme. Jesus does not merely repeat traditions; He speaks with a authority that commands demons and diseases. His word does what it says.',
      'The silencing of demons is not because their words are false, but because the timing and manner of revelation matter. Jesus’ identity will be fully disclosed in His death and resurrection, not through sensational claims.',
      'Prayer precedes mission. Jesus withdraws to a desolate place, and when the crowds pursue Him, He does not settle into celebrity. He moves on because the kingdom must be preached broadly.',
    ],
    theology: [
      'Jesus’ authority is divine authority. It extends over the spiritual and physical realms.',
      'The kingdom is both present and advancing. Healings and exorcisms are signs of its inbreaking.',
      'Compassion and mission belong together. Jesus heals individuals and refuses to let success in one place become the goal.',
    ],
    questions: [
      'What does it mean to you that Jesus teaches with authority?',
      'Why does Jesus silence the demons’ confession?',
      'How does prayer shape Jesus’ priorities in this passage?',
      'Where are you tempted to settle for comfort instead of mission?',
    ],
    application: [
      'Spend ten minutes in silence and prayer before making a decision this week.',
      'Ask God to show you one person who needs both compassion and the good news.',
      'Examine whether any “success” is keeping you from the broader mission God has given you.',
    ],
    prayer:
      'Lord Jesus, Your word has authority. Speak into the chaos of my life, heal what is broken, and keep me moving toward those who have not yet heard. Amen.',
    keyTerms: [
      {
        term: 'authority',
        original: 'ἐξουσία',
        transliteration: 'exousia',
        strongs: 'G1849',
        note: 'The right and power to act. Jesus’ authority is contrasted with the scribes’ teaching and is exercised over demons and disease.',
        source: blb('g1849'),
      },
      {
        term: 'rebuke',
        original: 'ἐπιτιμάω',
        transliteration: 'epitimaō',
        strongs: 'G2008',
        note: 'To rebuke, censure, or command sharply. Used of Jesus silencing demons and calming storms.',
        source: blb('g2008'),
      },
    ],
  },
  {
    id: 'luke-14',
    number: 14,
    title: 'Launch Out into the Deep',
    titleAr: 'أبحر إلى العمق',
    reference: 'Luke 5:1–16',
    chapterStart: 5,
    verseStart: 1,
    chapterEnd: 5,
    verseEnd: 16,
    objective:
      'To see how Jesus calls ordinary people, reveals their need, cleanses the unclean, and withdraws to pray.',
    context: [
      'The Sea of Galilee was the center of a fishing economy. Peter, Andrew, James, and John were experienced fishermen. Jesus teaches from Simon’s boat, then asks him to launch out after a fruitless night of fishing.',
      'Leprosy in the ancient world meant social and religious exclusion as well as physical suffering (Leviticus 13–14). A leper approaching Jesus is an act of desperate faith, and Jesus’ touch is an act of costly compassion.',
      'The phrase “catching people” uses a Greek word that can mean “take alive.” It is not a threat but a mission: people will be captured for life in the kingdom.',
    ],
    observations: [
      'Peter obeys despite professional experience and exhaustion: “at your word I will let down the nets.”',
      'The catch is overwhelming; Peter’s response is not pride but worship and fear: “Depart from me, for I am a sinful man.”',
      'Jesus does not reject Peter’s confession; He answers fear with a call: “Do not be afraid; from now on you will be catching people.”',
      'The leper says, “Lord, if you will, you can make me clean”; Jesus says, “I will; be clean,” and touches him.',
      'Jesus withdraws to desolate places to pray, even as His fame spreads.',
    ],
    interpretation: [
      'The miracle of the fish is a sign of Jesus’ authority over creation and a picture of the mission to come. Peter’s realization of his own sin in the presence of holiness is the right response to Jesus. Grace does not begin with self-confidence; it begins with honesty.',
      'Jesus’ touch of the leper would have made Him ritually unclean in the eyes of the law, yet the flow of impurity is reversed: the leper is cleansed. This is a powerful sign of the kingdom’s cleansing power.',
      'The withdrawal to prayer is not an escape from ministry but the source of it. Luke repeatedly shows Jesus praying at decisive moments.',
    ],
    theology: [
      'Jesus calls ordinary, flawed people and gives them a new purpose.',
      'Holiness is not contaminated by contact with the needy; in Jesus, cleansing flows outward.',
      'Prayer sustains mission. The Son depends on the Father.',
    ],
    questions: [
      'What does Peter’s response to the catch reveal about encountering Jesus?',
      'Why is Jesus’ touch of the leper significant?',
      'How do you respond when God’s call feels beyond your ability?',
      'What would it look like for prayer to precede your work this week?',
    ],
    application: [
      'Obey one clear prompting of Jesus this week, even if it feels inefficient.',
      'Bring your deepest sense of unworthiness to Jesus rather than hiding it.',
      'Set aside a regular time of prayer that is not tied to productivity.',
    ],
    prayer:
      'Lord, I am a sinful person, and You are holy — yet You call me. Cleanse me, and make me a catcher of people for Your kingdom. Amen.',
    keyTerms: [
      {
        term: 'catch people',
        original: 'ζωγρέω',
        transliteration: 'zōgreō',
        strongs: 'G2221',
        note: 'To take alive, to capture alive. Used in Luke 5:10 for the mission of gathering people into life, not for harm.',
        source: blb('g2221'),
      },
      {
        term: 'clean',
        original: 'καθαρίζω',
        transliteration: 'katharizō',
        strongs: 'G2511',
        note: 'To cleanse, purify, or make ceremonially clean. The healing of the leper is both physical restoration and restoration to community.',
        source: blb('g2511'),
      },
    ],
  },
  {
    id: 'luke-15',
    number: 15,
    title: 'Forgiven and Called',
    titleAr: 'مغفور له ومدعو',
    reference: 'Luke 5:17–39',
    chapterStart: 5,
    verseStart: 17,
    chapterEnd: 5,
    verseEnd: 39,
    objective:
      'To understand Jesus’ authority to forgive sins and the newness of life He brings, which cannot be contained in old wineskins.',
    context: [
      'The paralytic is lowered through the roof by friends desperate for healing. In first-century homes, roofs were often made of mud and thatch over beams, so digging through was possible, if messy.',
      'The scribes and Pharisees are present from “every village of Galilee and Judea and from Jerusalem.” The controversy is not incidental; it concerns the heart of Jesus’ identity.',
      'Levi (Matthew) is a tax collector, a collaborator with Rome and socially despised. Jesus eats at his house with “tax collectors and sinners,” provoking the religious leaders’ question.',
    ],
    observations: [
      'Jesus sees the friends’ faith and says to the paralytic, “Man, your sins are forgiven you” — addressing the deeper need first.',
      'The scribes reason that only God can forgive sins, and Jesus does not correct their premise; He demonstrates His authority.',
      'Jesus calls Levi with two words: “Follow me.” Levi leaves everything and hosts a banquet.',
      'Jesus describes Himself as a physician for the sick, not the righteous, and defends the joy of His presence with bridegroom and wineskin images.',
    ],
    interpretation: [
      'The healing is a visible sign of an invisible authority. Jesus does not merely claim to forgive; He heals to show that the Son of Man has authority on earth to forgive sins. The two are linked.',
      'The call of Levi shows that grace is not a reward for moral achievement. The banquet is a picture of the kingdom: insiders grumble while outsiders feast.',
      'The wineskin parable is about the newness of Jesus’ work. The old forms cannot contain the new life He brings. This does not mean the Old Testament is discarded; it means the new covenant transforms the old structures.',
    ],
    theology: [
      'Jesus shares God’s prerogative to forgive sins — a clear claim to divine authority.',
      'Grace calls the unworthy and creates a new community around a shared table.',
      'The Gospel brings joy, not merely obligation. The bridegroom is present.',
    ],
    questions: [
      'Why does Jesus forgive the paralytic’s sins before healing his body?',
      'What does the banquet with sinners reveal about the kingdom?',
      'How do you react when grace is extended to someone you consider undeserving?',
      'What old wineskin might be limiting the new work God wants to do in you?',
    ],
    application: [
      'Bring a specific sin to Jesus and receive His forgiveness without self-punishment.',
      'Invite someone to a meal who would not expect to be included.',
      'Ask God to show you where you are clinging to old patterns that cannot contain new life.',
    ],
    prayer:
      'Lord Jesus, You have authority to forgive. Forgive me, heal me, and call me to follow You with joy. Make me a person who welcomes the unlikely. Amen.',
    keyTerms: [
      {
        term: 'forgive',
        original: 'ἀφίημι',
        transliteration: 'aphiēmi',
        strongs: 'G863',
        note: 'To send away, release, cancel, pardon. Used of sins and debts. Jesus’ authority to forgive is the central controversy here.',
        source: blb('g863'),
      },
      {
        term: 'new',
        original: 'καινός',
        transliteration: 'kainos',
        strongs: 'G2537',
        note: 'New in quality, fresh, unprecedented — distinct from neos (new in time). The new wine and new wineskins point to the newness of the kingdom.',
        source: blb('g2537'),
      },
    ],
  },
  {
    id: 'luke-16',
    number: 16,
    title: 'Lord of the Sabbath',
    titleAr: 'رب السبت',
    reference: 'Luke 6:1–16',
    chapterStart: 6,
    verseStart: 1,
    chapterEnd: 6,
    verseEnd: 16,
    objective:
      'To see Jesus interpret the Sabbath through mercy and to choose a leadership community rooted in prayer.',
    context: [
      'The Sabbath was central to Jewish identity and worship. The Pharisees’ concern about plucking grain reflects their interpretation of work prohibitions, not a random accusation. Jesus responds by appealing to David’s eating of the showbread (1 Samuel 21:1–6) and to the Sabbath’s purpose.',
      'The man with a withered hand is placed in the synagogue on the Sabbath, likely as a test. Jesus brings the man to the center and asks a question that exposes the leaders’ priorities.',
      'Before choosing the twelve, Jesus spends the night in prayer. The list includes a tax collector, a zealot, and Judas Iscariot — a community with political and personal tensions.',
    ],
    observations: [
      'Jesus defends His disciples by citing David and by declaring Himself “lord of the Sabbath.”',
      'The Sabbath question is framed as a choice between doing good and doing harm, saving life and destroying it.',
      'Jesus restores the man’s hand, and the religious leaders are filled with fury.',
      'Jesus chooses the twelve after prayer, naming ordinary and unlikely men.',
    ],
    interpretation: [
      'Jesus does not dismiss the Sabbath; He interprets it according to its purpose. The Sabbath was given for rest and worship, not as a weapon against the needy. His lordship over the Sabbath means He is the one who defines its true meaning.',
      'The healing is a Sabbath act of creation: a withered hand is restored. The leaders would rather preserve their rules than rejoice in a healing. Jesus exposes the hardness beneath their precision.',
      'The choice of the twelve shows that leadership in the kingdom is not based on pedigree. It is grounded in prayer and shaped by grace. Judas’s presence is a sober reminder that proximity to Jesus is not the same as loyalty to Him.',
    ],
    theology: [
      'Jesus is Lord of the Sabbath — a claim to divine authority over the Law.',
      'Mercy fulfills the Law rather than violating it.',
      'Kingdom leadership begins in prayer and is exercised in humble service.',
    ],
    questions: [
      'What does Jesus’ Sabbath controversy teach us about the purpose of God’s commands?',
      'How can religious precision become a way of avoiding mercy?',
      'Why does Jesus choose ordinary people for leadership?',
      'Where do you need to bring your own rigidity to Jesus?',
    ],
    application: [
      'Practice a Sabbath rhythm this week that includes rest, worship, and mercy.',
      'Do one concrete act of good for someone, even if it disrupts your plans.',
      'Pray for the leaders in your church, and consider how you can support them.',
    ],
    prayer:
      'Lord of the Sabbath, teach me to rest in You and to do good without fear. Soften my heart where rules have crowded out mercy. Amen.',
    keyTerms: [
      {
        term: 'Sabbath',
        original: 'σάββατον',
        transliteration: 'sabbaton',
        strongs: 'G4521',
        note: 'The seventh day of rest, rooted in creation (Genesis 2:2–3) and the exodus (Deuteronomy 5:15). Jesus claims authority over its observance.',
        source: blb('g4521'),
      },
      {
        term: 'withered',
        original: 'ξηρός',
        transliteration: 'xēros',
        strongs: 'G3584',
        note: 'Dry, shriveled. Used of the man’s hand; the healing restores what was dried up and useless.',
        source: blb('g3584'),
      },
    ],
  },
  {
    id: 'luke-17',
    number: 17,
    title: 'The Sermon on the Plain',
    titleAr: 'الموعظة على السهل',
    reference: 'Luke 6:17–49',
    chapterStart: 6,
    verseStart: 17,
    chapterEnd: 6,
    verseEnd: 49,
    objective:
      'To hear Jesus’ kingdom ethic: blessing for the poor and needy, love for enemies, mercy like the Father’s, and a life built on obedient hearing.',
    context: [
      'Luke’s Sermon on the Plain parallels Matthew’s Sermon on the Mount but is shorter and set on a level place. Some scholars see two versions of the same teaching; others see two different occasions. The ethical core is consistent.',
      'The crowd includes disciples and a great multitude from Judea, Jerusalem, and the coast of Tyre and Sidon — a Gentile region. The sermon is addressed to disciples in the hearing of the crowd.',
      'The blessings and woes echo the prophets and the Magnificat. They are not a formula for prosperity but a declaration of God’s favor toward the vulnerable and His warning to the self-satisfied.',
    ],
    observations: [
      'The blessings are addressed to the poor, the hungry, the weeping, and the hated — not to the self-sufficient.',
      'The woes warn the rich, the full, the laughing, and the well-spoken-of. These are not absolute condemnations but warnings about misplaced trust.',
      'Jesus commands love for enemies, blessing, prayer, generosity, and the Golden Rule.',
      'The sermon ends with the image of two houses: hearing without doing is building on sand.',
    ],
    interpretation: [
      'The sermon is not a new law by which to earn salvation. It is the ethic of the kingdom for those who have received grace. The blessings describe the posture of those who know their need; the woes warn those who are comfortable and self-assured.',
      'Love for enemies is the radical center. It reflects the character of God, who is kind to the ungrateful and evil. Jesus does not say that boundaries are wrong; He says that retaliation, hatred, and self-protection cannot rule the disciple’s heart.',
      'The speck-and-plank image calls for self-examination before correction. The good tree bears good fruit; the heart is the source of speech and action. Hearing without obedience is self-deception.',
    ],
    theology: [
      'God’s kingdom reverses human values: the poor are blessed, the proud are warned.',
      'God’s mercy is the model for human mercy. We are called to be like our Father.',
      'Obedience is the evidence of a life built on Christ, not the price of His love.',
    ],
    questions: [
      'Which blessing or woe speaks most directly to your current situation?',
      'Who is an “enemy” you are called to love in practical terms?',
      'Where are you more concerned with the speck in another’s eye than the plank in your own?',
      'What would it mean to build your life on Jesus’ words this week?',
    ],
    application: [
      'Choose one enemy or difficult person and pray a blessing over them each day this week.',
      'Do one act of generosity that no one will know about.',
      'Examine one area where you hear Jesus’ teaching but do not practice it; take a concrete step of obedience.',
    ],
    prayer:
      'Father, make me merciful as You are merciful. Teach me to love without calculation, to give without applause, and to build my life on obedience to Your Son. Amen.',
    keyTerms: [
      {
        term: 'blessed',
        original: 'μακάριος',
        transliteration: 'makarios',
        strongs: 'G3107',
        note: 'Favored, happy, flourishing under God’s approval. It describes a state of divine blessing, not merely a feeling.',
        source: blb('g3107'),
      },
      {
        term: 'poor',
        original: 'πτωχός',
        transliteration: 'ptōchos',
        strongs: 'G4434',
        note: 'Destitute, lacking resources; often used figuratively for spiritual need. Luke’s version is more concrete than Matthew’s “poor in spirit,” though both point to dependence on God.',
        source: blb('g4434'),
      },
    ],
  },
  {
    id: 'luke-18',
    number: 18,
    title: 'Faith That Amazes Jesus',
    titleAr: 'إيمان يدهش يسوع',
    reference: 'Luke 7:1–17',
    chapterStart: 7,
    verseStart: 1,
    chapterEnd: 7,
    verseEnd: 17,
    objective:
      'To see faith that humbly trusts Jesus’ word and compassion that raises the dead.',
    context: [
      'A centurion commanded about a hundred soldiers and served the occupying power. He was a Gentile, yet he cared for his servant and had built a synagogue for the local Jews. His humility is striking.',
      'The elders appeal to the centurion’s worthiness; the centurion himself says, “I am not worthy.” Jesus marvels at his faith — a faith that understands authority and trusts a word from a distance.',
      'Nain was a village southwest of Mount Tabor. A widow’s only son had died. In that culture, losing an only son left a widow without social and economic protection. Jesus’ compassion is not abstract; it meets a concrete crisis.',
    ],
    observations: [
      'The centurion sends intermediaries and then friends, showing deference and humility.',
      'He asks Jesus only to “say the word,” trusting authority without requiring presence or spectacle.',
      'Jesus says, “Not even in Israel have I found such faith.”',
      'At Nain, Jesus sees the widow, has compassion, touches the bier, and gives her son back to her.',
      'The crowd’s response is fear and praise: “A great prophet has arisen among us! God has visited his people!”',
    ],
    interpretation: [
      'The centurion’s faith is not merely confidence in a miracle; it is an understanding of authority. He recognizes that Jesus’ word carries the same kind of command as a centurion’s order. Faith takes Jesus at His word.',
      'The contrast between the elders’ “he is worthy” and the centurion’s “I am not worthy” is deliberate. Grace is not earned by building projects or social standing. The outsider displays the posture of the kingdom.',
      'Jesus’ compassion at Nain is the first raising of the dead in Luke. It anticipates the resurrection and reveals the heart of God for the bereaved. The miracle is not staged; it flows from seeing a mother’s grief.',
    ],
    theology: [
      'Faith is trust in the authority and goodness of Jesus’ word.',
      'God’s grace reaches beyond ethnic boundaries; outsiders can shame insiders by their faith.',
      'Compassion is embodied. Jesus sees, feels, touches, and restores.',
    ],
    questions: [
      'What makes the centurion’s faith remarkable?',
      'How does his humility challenge your approach to God?',
      'Where do you need to trust Jesus’ word without demanding a sign?',
      'How can you embody compassion for someone who is grieving or vulnerable?',
    ],
    application: [
      'Write down one situation you cannot control and entrust it to Jesus’ word.',
      'Reach out to someone who is grieving, with presence rather than easy answers.',
      'Pray for humility in your service, remembering that grace is not earned.',
    ],
    prayer:
      'Lord, I am not worthy to have You come under my roof — but say the word, and my soul will be healed. Thank You for Your compassion that meets us in grief. Amen.',
  },
  {
    id: 'luke-19',
    number: 19,
    title: 'The One Who Is to Come',
    titleAr: 'الآتي',
    reference: 'Luke 7:18–50',
    chapterStart: 7,
    verseStart: 18,
    chapterEnd: 7,
    verseEnd: 50,
    objective:
      'To see Jesus answer doubt with the evidence of His works, and to understand forgiveness as a gift of love rather than a reward.',
    context: [
      'John the Baptist is in prison, and his disciples bring his question: “Are you the one who is to come, or shall we look for another?” John had announced judgment and fire; Jesus is healing and eating with sinners. The question is understandable.',
      'Jesus’ answer echoes Isaiah 35:5–6 and 61:1: the blind see, the lame walk, lepers are cleansed, the deaf hear, the dead are raised, the poor receive good news. He adds, “Blessed is the one who is not offended by me.”',
      'The woman who anoints Jesus is described as “a woman of the city, who was a sinner.” She is not named here. Her act is extravagant, tearful, and socially risky. Simon the Pharisee’s silent judgment becomes a teaching moment.',
    ],
    observations: [
      'Jesus does not condemn John’s question; He answers it with deeds and Scripture.',
      'He praises John as a prophet and more, yet says the least in the kingdom is greater than John — a statement about the new era, not John’s personal failure.',
      'The parable of the two debtors shows that forgiveness produces love; the one forgiven much loves much.',
      'Jesus forgives the woman’s sins and says, “Your faith has saved you; go in peace.”',
    ],
    interpretation: [
      'John’s doubt is not the unbelief of a cynic. It is the honest question of a faithful man whose expectations do not match what he sees. Jesus handles it with patience and evidence, not rebuke.',
      'The banquet scene contrasts two responses to Jesus. Simon offers hospitality but withholds welcome; the woman offers extravagant love because she knows she has been forgiven. Jesus does not say her love earns forgiveness; He says her forgiveness produces love.',
      'The story does not minimize sin. It magnifies grace. The woman is not merely a moral example; she is a recipient of pardon. Jesus’ authority to forgive remains the central issue.',
    ],
    theology: [
      'Jesus is the coming one, the fulfillment of Isaiah’s promises.',
      'Doubt can be brought honestly to Jesus; He invites examination, not blind assent.',
      'Forgiveness is grace, and grace produces love. Moralism produces coldness.',
    ],
    questions: [
      'What do Jesus’ works reveal about the kind of Messiah He is?',
      'How do you handle doubt when God does not meet your expectations?',
      'Where do you identify with Simon rather than the woman?',
      'How does knowing you are forgiven shape your love for Jesus?',
    ],
    application: [
      'Write down your honest questions for Jesus and bring them to Him in prayer.',
      'Express love to Jesus in a concrete, generous act this week.',
      'Forgive someone as an act of gratitude for the forgiveness you have received.',
    ],
    prayer:
      'Lord Jesus, You are the coming one. Strengthen my faith when I cannot see the whole picture, and let my love flow from the forgiveness I have received. Amen.',
    keyTerms: [
      {
        term: 'offended',
        original: 'σκανδαλίζω',
        transliteration: 'skandalizō',
        strongs: 'G4624',
        note: 'To cause to stumble, to take offense. Jesus warns that His unexpected approach can become a stumbling block if we insist on our own expectations.',
        source: blb('g4624'),
      },
    ],
  },
  {
    id: 'luke-20',
    number: 20,
    title: 'The Sower and the Soil',
    titleAr: 'الزارع والتربة',
    reference: 'Luke 8:1–21',
    chapterStart: 8,
    verseStart: 1,
    chapterEnd: 8,
    verseEnd: 21,
    objective:
      'To hear the word of God with an honest heart, hold it fast, and bear fruit with patience.',
    context: [
      'Jesus travels through towns and villages with the twelve and several women who support the ministry from their resources. Mary Magdalene, Joanna, and Susanna are named. Luke gives women a prominent role in the Gospel’s witness.',
      'The parable of the sower reflects first-century farming. Seed was broadcast by hand; paths, rocky soil, and thorns were common obstacles. The parable is both an invitation and a warning.',
      'The interpretation identifies the seed as the word of God and the soils as different responses. The “mystery” of the kingdom is given to the disciples, while others receive parables that can veil as well as reveal (Isaiah 6:9–10).',
    ],
    observations: [
      'The parable’s focus is not the sower but the soils — the condition of the hearer’s heart.',
      'The good soil is described as “honest and good,” holding fast the word and bearing fruit “with patience.”',
      'The lamp is not hidden; what is secret will become visible. Hearing is a moral act: “take care then how you hear.”',
      'Jesus redefines family: “My mother and my brothers are those who hear the word of God and do it.”',
    ],
    interpretation: [
      'The four soils are not four fixed personality types. They describe responses to the word that can change. The parable invites self-examination: Am I distracted, shallow, entangled, or receptive?',
      'Perseverance is a key theme. Fruit comes “with patience,” not immediately. The word must be held fast through testing.',
      'Jesus’ family statement is not a rejection of Mary and His brothers. It is an expansion of belonging: obedience to the word creates a new family around Him.',
    ],
    theology: [
      'God’s word is powerful and productive, but human response matters.',
      'The kingdom grows through patient endurance, not instant results.',
      'Hearing God’s word is never neutral. It calls for obedience and forms a new community.',
    ],
    questions: [
      'Which soil best describes your current response to God’s word?',
      'What “thorns” are choking the word in your life?',
      'How does the call to patience challenge your expectations of growth?',
      'What does it mean to belong to Jesus’ family by hearing and doing the word?',
    ],
    application: [
      'Choose one distraction to remove this week so that the word can take root.',
      'Read the same passage several days in a row and note what you hear differently.',
      'Obey one specific thing Scripture has been asking of you.',
    ],
    prayer:
      'Lord, give me an honest and good heart. Let Your word take root, survive the testing, and bear fruit with patience. Amen.',
    keyTerms: [
      {
        term: 'parable',
        original: 'παραβολή',
        transliteration: 'parabolē',
        strongs: 'G3850',
        note: 'A comparison or illustration, often a story drawn from everyday life that reveals the kingdom to those willing to hear and conceals it from the hard-hearted.',
        source: blb('g3850'),
      },
    ],
  },
  {
    id: 'luke-21',
    number: 21,
    title: 'Authority Over Storm and Death',
    titleAr: 'سلطان على العاصفة والموت',
    reference: 'Luke 8:22–56',
    chapterStart: 8,
    verseStart: 22,
    chapterEnd: 8,
    verseEnd: 56,
    objective:
      'To see Jesus’ absolute authority over nature, demons, disease, and death — and to hear His call to faith amid fear.',
    context: [
      'The Sea of Galilee is subject to sudden, violent storms because of its geography. Experienced fishermen are terrified. Jesus is asleep in the boat.',
      'The Gerasene (or Gadarene) region was Gentile territory on the eastern side of the lake. The man’s condition is severe: isolated, naked, living among tombs, and supernaturally strong. The pigs suggest a Gentile economy.',
      'Jairus is a ruler of the synagogue, while the woman with the flow of blood is unnamed and ceremonially unclean. Jesus moves between the socially powerful and the socially excluded without partiality.',
    ],
    observations: [
      'The disciples wake Jesus with “Master, we are perishing!” He rebukes the wind and waves, and there is calm.',
      'The disciples’ question is awe: “Who then is this, that he commands even winds and water?”',
      'The demon-possessed man is healed and sent home to declare what God has done for him.',
      'The woman touches the fringe of Jesus’ garment; He calls her “daughter” and sends her in peace.',
      'Jairus’s daughter is raised after Jesus says, “Do not fear; only believe.”',
    ],
    interpretation: [
      'The storm story is not primarily a lesson about weathering life’s storms. It is a revelation of Jesus’ identity. The one who commands the sea is the Creator (Psalm 107:29). The disciples’ fear shifts from the storm to the One in the boat.',
      'The Gerasene deliverance shows that Jesus’ authority crosses boundaries. The townspeople’s fear and request for Jesus to leave is tragic; the healed man’s testimony becomes the first missionary witness in Gentile territory.',
      'The interwoven stories of Jairus and the bleeding woman emphasize faith and compassion. The delay does not thwart Jesus; it creates space for a hidden sufferer to be seen and restored.',
    ],
    theology: [
      'Jesus is Lord over creation and the spiritual realm.',
      'No person is beyond His reach — not a violent demoniac, not a ritually unclean woman, not a dead child.',
      'Faith is not the absence of fear; it is turning to Jesus in the midst of it.',
    ],
    questions: [
      'Why does the storm reveal more about Jesus than about the disciples’ coping skills?',
      'What does the Gerasene man’s mission teach us about witness?',
      'How does Jesus treat the woman who was considered unclean?',
      'Where do you need to hear “do not fear; only believe”?',
    ],
    application: [
      'Name the “storm” that is currently frightening you, and bring it to Jesus specifically.',
      'Tell someone what God has done for you, especially if you feel unqualified.',
      'Look for a person who is unseen or excluded and make space for them.',
    ],
    prayer:
      'Lord Jesus, You calm the storm and call the dead to life. Speak peace into my fear, and let my life testify to Your power and compassion. Amen.',
  },
]
