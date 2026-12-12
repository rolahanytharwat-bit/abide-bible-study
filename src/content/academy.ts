export interface LessonSection {
  heading: string
  body: string
}

export interface Lesson {
  id: string
  title: string
  objective: string
  minutes: number
  sections: LessonSection[]
  references: string[]
  reflection: string[]
  review: string[]
  readings: { label: string; url?: string }[]
  summary: string
}

export interface Course {
  id: string
  title: string
  titleAr?: string
  description: string
  level: 'Foundation' | 'Growing' | 'Deeper'
  theme: string
  lessons: Lesson[]
}

export const COURSES: Course[] = [
  {
    id: 'how-to-study',
    title: 'How to Study the Bible',
    titleAr: 'كيف تدرس الكتاب المقدس',
    description: 'A practical foundation in careful reading: context, observation, interpretation, application, and prayer.',
    level: 'Foundation',
    theme: 'Bible study methods',
    lessons: [
      {
        id: 'study-1',
        title: 'Read in Context',
        objective: 'To read every passage within its literary, historical, and canonical context before applying it.',
        minutes: 18,
        sections: [
          {
            heading: 'Context is not optional',
            body:
              'A text without a context becomes a pretext. Before asking what a verse means for me, ask what it meant in its sentence, paragraph, book, and historical setting. Read the surrounding paragraphs, identify the speaker and audience, and notice the argument or narrative flow. A single verse may be true in isolation yet be misapplied when detached from its purpose.',
          },
          {
            heading: 'Three circles of context',
            body:
              'First, literary context: what comes before and after? What genre is this — narrative, poetry, prophecy, letter, apocalypse? Second, historical context: what was happening when this was written, and what would the first hearers have understood? Third, canonical context: where does this passage sit in the Bible’s unfolding story? Use introductions, maps, and reliable reference works, and always return to the text itself.',
          },
        ],
        references: ['Luke 1:1–4', 'Acts 17:10–12', '2 Timothy 2:15', 'Nehemiah 8:8'],
        reflection: [
          'Choose a familiar verse. Read the whole chapter around it and write down what changes when you see it in context.',
        ],
        review: [
          'Name the three circles of context and give one example of each.',
          'Why can a verse be true and still be misapplied?',
        ],
        readings: [
          { label: 'BibleProject — How to Read the Bible', url: 'https://bibleproject.com/explore/how-to-read-the-bible/' },
          { label: 'Blue Letter Bible — study tools', url: 'https://www.blueletterbible.org/' },
        ],
        summary: 'Context guards us from making the Bible say what we want it to say. Read widely, then zoom in.',
      },
      {
        id: 'study-2',
        title: 'Observe Before You Interpret',
        objective: 'To build the habit of patient observation: characters, structure, repetition, commands, promises, and contrasts.',
        minutes: 20,
        sections: [
          {
            heading: 'Slow looking',
            body:
              'Observation asks, “What does the text actually say?” Read the passage several times, preferably in more than one translation. Mark repeated words, logical connectors (“therefore,” “but,” “so that”), commands, promises, warnings, and contrasts. Note who is speaking, who is addressed, and how the passage is structured. Resist the urge to jump to application.',
          },
          {
            heading: 'Ask the text questions',
            body:
              'Good observation produces good questions. Why does the author repeat this word? Why is this detail included? What is surprising or tense? What would a first-century hearer notice? Write your observations as specific statements, not vague impressions. The goal is not to find a hidden code but to see what is plainly there and to notice what we usually skip.',
          },
        ],
        references: ['Mark 4:1–20', 'Psalm 1', 'Philippians 2:1–11', 'Luke 15:1–32'],
        reflection: [
          'Take Luke 15:11–32 and list ten observations without interpreting them. Then compare your list with a commentary.',
        ],
        review: [
          'What is the difference between observation and interpretation?',
          'Why does repetition matter in biblical literature?',
        ],
        readings: [{ label: 'BibleProject — Literary styles', url: 'https://bibleproject.com/explore/' }],
        summary: 'Observation is the discipline of seeing. Most interpretive errors begin with a failure to look.',
      },
      {
        id: 'study-3',
        title: 'Interpret with Humility',
        objective: 'To distinguish what the text says, what it likely means, and what theological conclusions we draw.',
        minutes: 22,
        sections: [
          {
            heading: 'Meaning and significance',
            body:
              'Interpretation seeks the author’s intended meaning in context. That meaning is stable; our applications may vary. Ask how the passage fits the book’s purpose, how it relates to the whole Bible, and how it points to Christ. Recognize the difference between explicit statements, reasonable inferences, and disputed interpretations. When Christians have disagreed for centuries, do not pretend the question is settled by a clever argument.',
          },
          {
            heading: 'Use tools, not shortcuts',
            body:
              'Lexicons, commentaries, and historical references are servants, not masters. A word’s range of meanings is not automatically present every time it appears; context decides. Do not build doctrine on a pun, an etymology, or a single verse. Compare Scripture with Scripture, check multiple reliable sources, and be willing to say, “I am not sure.” Humility is not weakness; it is honesty before God.',
          },
        ],
        references: ['2 Peter 1:20–21', 'Acts 8:26–35', 'Luke 24:25–27', '1 Corinthians 2:12–16'],
        reflection: [
          'Write one sentence distinguishing what your passage says, what you think it means, and what you might apply.',
        ],
        review: [
          'What is the difference between a word’s range of meaning and its meaning in context?',
          'How should we handle genuinely disputed interpretations?',
        ],
        readings: [
          { label: 'STEPBible — original languages', url: 'https://www.stepbible.org/' },
          { label: 'NET Bible translator notes', url: 'https://netbible.org/' },
        ],
        summary: 'Interpretation is a disciplined, prayerful pursuit of the author’s meaning — held with humility.',
      },
      {
        id: 'study-4',
        title: 'Apply and Pray',
        objective: 'To move from understanding to obedient response without reducing the text to a moral checklist.',
        minutes: 18,
        sections: [
          {
            heading: 'Application flows from meaning',
            body:
              'Application is not adding a moral to every story. It is responding to what God has revealed. Ask: What does this teach about God? About humanity? Is there a sin to confess, a promise to trust, a command to obey, a truth to believe? Application should be concrete enough to act on and humble enough to depend on grace.',
          },
          {
            heading: 'Pray the text',
            body:
              'Turn your observations into prayer. Praise God for what the passage reveals. Confess where you fall short. Ask for the Spirit’s help to obey. End by committing to one specific response. Bible study that never becomes prayer and obedience has stopped short of its purpose.',
          },
        ],
        references: ['James 1:22–25', 'Psalm 119:33–40', 'Matthew 7:24–27', 'Colossians 3:16'],
        reflection: [
          'Write a prayer based on your passage, including praise, confession, petition, and one act of obedience.',
        ],
        review: [
          'Why is application more than a moral checklist?',
          'What is one danger of applying a passage before understanding it?',
        ],
        readings: [{ label: 'Desiring God — Bible reading', url: 'https://www.desiringgod.org/' }],
        summary: 'The goal of study is not information but communion and obedience.',
      },
    ],
  },
  {
    id: 'gospel',
    title: 'Understanding the Gospel',
    description: 'The good news in the Bible’s story: creation, fall, redemption, and the risen Christ.',
    level: 'Foundation',
    theme: 'Soteriology',
    lessons: [
      {
        id: 'gospel-1',
        title: 'The Story the Gospel Answers',
        objective: 'To see the Gospel as the climax of the Bible’s story, not an isolated transaction.',
        minutes: 20,
        sections: [
          {
            heading: 'Creation and fall',
            body:
              'The Bible begins with a good creation, a good God, and humanity made in His image for relationship and rule. Sin enters through distrust and disobedience, bringing alienation, guilt, and death. Every subsequent story — the flood, Babel, the patriarchs, the exodus, the kings, the exile — shows both human failure and God’s patience.',
          },
          {
            heading: 'Promise and fulfillment',
            body:
              'God does not abandon His creation. He calls Abraham and promises blessing to all nations. He delivers Israel and makes a covenant. He promises a new covenant, a new heart, and a Davidic king. The Gospel announces that these promises converge in Jesus: the faithful Israelite, the Son of David, the Servant who bears sin, and the risen Lord.',
          },
        ],
        references: ['Genesis 1–3', 'Genesis 12:1–3', 'Jeremiah 31:31–34', 'Luke 24:44–47'],
        reflection: ['Where do you see the pattern of promise and fulfillment in your own life?'],
        review: ['Why does the Gospel need the Old Testament to be understood?', 'What are the four major movements of the biblical story?'],
        readings: [{ label: 'BibleProject — Gospel overview', url: 'https://bibleproject.com/explore/' }],
        summary: 'The Gospel is the good news that God has acted in Christ to restore His broken creation.',
      },
      {
        id: 'gospel-2',
        title: 'The Cross and the Resurrection',
        objective: 'To understand the cross as substitution and the resurrection as victory and vindication.',
        minutes: 24,
        sections: [
          {
            heading: 'The cross',
            body:
              'The New Testament presents the death of Jesus as both a human injustice and a divine purpose. He dies as the innocent for the guilty, bearing sin and its curse (Isaiah 53; 2 Corinthians 5:21; Galatians 3:13). The cross reveals God’s justice and love together: sin is not ignored, and sinners are not abandoned.',
          },
          {
            heading: 'The resurrection',
            body:
              'The resurrection is not a symbol of new beginnings; it is the bodily victory of Jesus over death. It vindicates His identity, completes His saving work, and guarantees the future resurrection of His people (1 Corinthians 15). The risen Jesus commissions witnesses and sends the Spirit. Christianity stands or falls with this event.',
          },
        ],
        references: ['Isaiah 53', 'Luke 23–24', '1 Corinthians 15:1–23', 'Romans 4:25'],
        reflection: ['Spend time before the cross and the empty tomb. What do you want to say to Jesus?'],
        review: ['How do the cross and resurrection belong together?', 'What difference does the bodily resurrection make?'],
        readings: [{ label: 'BibleProject — Crucifixion and resurrection', url: 'https://bibleproject.com/explore/' }],
        summary: 'The cross saves; the resurrection proves and completes it.',
      },
      {
        id: 'gospel-3',
        title: 'Grace, Faith, and Repentance',
        objective: 'To distinguish grace from merit and to understand faith and repentance as the response to good news.',
        minutes: 20,
        sections: [
          {
            heading: 'Grace alone',
            body:
              'Grace is God’s free favor to the undeserving. It is not a reward for good behavior, religious background, or sincerity. Ephesians 2:8–9 makes this explicit: salvation is by grace through faith, not by works, so that no one can boast. Good works are the fruit of salvation, not its root.',
          },
          {
            heading: 'Faith and repentance',
            body:
              'Faith is trust in Christ, not merely agreement with facts. Repentance is a change of mind and life that turns from sin toward God. They are two aspects of one response to the Gospel. Both are gifts of grace and calls of the Gospel. Assurance rests not on the intensity of our feelings but on the finished work of Christ.',
          },
        ],
        references: ['Ephesians 2:1–10', 'Acts 2:37–41', 'Romans 10:9–10', 'Titus 3:4–7'],
        reflection: ['Where are you tempted to add something to grace? Name it and bring it to the cross.'],
        review: ['What is the difference between faith and mere intellectual agreement?', 'How are faith and repentance related?'],
        readings: [{ label: 'The Gospel Coalition — grace', url: 'https://www.thegospelcoalition.org/' }],
        summary: 'Salvation is grace from beginning to end, received by faith and lived in repentance.',
      },
    ],
  },
  {
    id: 'biblical-theology',
    title: 'Introduction to Biblical Theology',
    description: 'Trace the Bible’s unified story through creation, covenant, kingdom, exile, and new creation.',
    level: 'Growing',
    theme: 'Biblical theology',
    lessons: [
      {
        id: 'bt-1',
        title: 'What Is Biblical Theology?',
        objective: 'To distinguish biblical theology from systematic theology and learn to trace themes across the canon.',
        minutes: 18,
        sections: [
          {
            heading: 'A story-shaped discipline',
            body:
              'Biblical theology asks how the Bible’s parts relate to its whole. It attends to historical progression, literary form, and the unfolding of revelation. Systematic theology asks what the whole Bible teaches on a topic; biblical theology asks how that teaching develops across the canon. Both are valuable and should inform each other.',
          },
          {
            heading: 'The danger of flat reading',
            body:
              'A flat reading treats every verse as if it were written directly to us with no historical distance. Biblical theology helps us respect the shape of the story: promises before fulfillment, shadow before substance, and progressive revelation. It keeps us from reading the New Testament back into the Old in a way that ignores the Old Testament’s own voice.',
          },
        ],
        references: ['Luke 24:25–27', 'Hebrews 1:1–4', 'Romans 15:4', '2 Timothy 3:14–17'],
        reflection: ['Choose a theme (temple, covenant, kingdom, sacrifice) and trace it through three passages.'],
        review: ['How does biblical theology differ from systematic theology?', 'Why is historical progression important?'],
        readings: [{ label: 'BibleProject — Biblical themes', url: 'https://bibleproject.com/explore/' }],
        summary: 'Biblical theology reads the Bible as a unified, progressive story climaxing in Christ.',
      },
      {
        id: 'bt-2',
        title: 'Creation, Fall, Redemption',
        objective: 'To trace the Bible’s basic plot line and see how each act informs the Gospel.',
        minutes: 20,
        sections: [
          {
            heading: 'The plot',
            body:
              'Creation establishes God’s good design and humanity’s vocation. The fall introduces sin, shame, and exile, but judgment is accompanied by promise. Redemption unfolds through Abraham, Israel, the exodus, the monarchy, and the prophets, who anticipate a new covenant and a new creation. The New Testament announces fulfillment in Christ and looks forward to consummation.',
          },
          {
            heading: 'Living in the story',
            body:
              'Christians live between redemption accomplished and redemption completed. We are forgiven and being renewed, citizens of a kingdom that has come and is still coming. This tension explains both our joy and our groaning. The story gives us a framework for suffering, hope, and mission.',
          },
        ],
        references: ['Genesis 1–3', 'Genesis 12:1–3', 'Romans 8:18–25', 'Revelation 21–22'],
        reflection: ['Where are you experiencing the “already” and the “not yet” of redemption?'],
        review: ['How does the fall shape the Bible’s storyline?', 'What does it mean to live between the times?'],
        readings: [{ label: 'Thirdmill — biblical theology', url: 'https://thirdmill.org/arabic/' }],
        summary: 'The Bible’s plot moves from creation to new creation through the redemption accomplished in Christ.',
      },
      {
        id: 'bt-3',
        title: 'Covenant and Kingdom',
        objective: 'To understand covenant and kingdom as organizing themes that converge in Jesus.',
        minutes: 20,
        sections: [
          {
            heading: 'Covenant',
            body:
              'God relates to His people through covenant: with Noah, Abraham, Israel, David, and the new covenant promised in Jeremiah 31. Covenants include promises, obligations, and signs. They reveal God’s faithfulness and human responsibility. The New Testament presents Jesus as the mediator of the new covenant, whose blood secures forgiveness and renewal.',
          },
          {
            heading: 'Kingdom',
            body:
              'God’s reign is both a present reality and a future hope. Israel’s kings were meant to reflect God’s rule, but they failed. Jesus announces that the kingdom has come near in His person and will be consummated at His return. The kingdom is not a political program but God’s saving reign, creating a people who live under His rule now.',
          },
        ],
        references: ['Genesis 15', '2 Samuel 7', 'Jeremiah 31:31–34', 'Luke 22:20', 'Revelation 11:15'],
        reflection: ['What does it mean for you to live under God’s reign today?'],
        review: ['What are the major biblical covenants?', 'How is the kingdom present and future?'],
        readings: [{ label: 'BibleProject — Covenant and kingdom', url: 'https://bibleproject.com/explore/' }],
        summary: 'Covenant and kingdom meet in Jesus, the mediator and King.',
      },
    ],
  },
  {
    id: 'systematic-theology',
    title: 'Introduction to Systematic Theology',
    description: 'Why doctrine matters, who God is, and how the person and work of Christ hold the center.',
    level: 'Growing',
    theme: 'Systematic theology',
    lessons: [
      {
        id: 'st-1',
        title: 'Why Doctrine Matters',
        objective: 'To see doctrine as worshipful understanding rather than cold abstraction.',
        minutes: 18,
        sections: [
          {
            heading: 'Doctrine is for life',
            body:
              'Doctrine is simply teaching — what the church believes about God and His works. It matters because what we believe shapes how we pray, live, and love. Sound doctrine is not opposed to devotion; it grounds it. At the same time, doctrine can become an idol when it is used for pride rather than worship.',
          },
          {
            heading: 'Doing theology responsibly',
            body:
              'Systematic theology draws on exegesis, biblical theology, church history, and creeds. It seeks coherence without flattening tension. Good theology is accountable to Scripture, open to correction, and expressed in humility. The goal is not to master God but to be mastered by the truth.',
          },
        ],
        references: ['Deuteronomy 6:4–9', 'Acts 2:42', '1 Timothy 4:16', 'Titus 2:1'],
        reflection: ['Name one doctrine that has shaped your prayer life. How?'],
        review: ['Why is doctrine not opposed to devotion?', 'What sources should inform systematic theology?'],
        readings: [{ label: 'Thirdmill — systematic theology', url: 'https://thirdmill.org/arabic/' }],
        summary: 'Doctrine is the church’s worshipful attempt to understand and live the truth of Scripture.',
      },
      {
        id: 'st-2',
        title: 'The Doctrine of God',
        objective: 'To grasp God’s holiness, love, sovereignty, and triunity without reducing one attribute to another.',
        minutes: 22,
        sections: [
          {
            heading: 'Attributes in harmony',
            body:
              'God is holy, loving, just, merciful, faithful, omniscient, omnipotent, and sovereign. These are not competing parts of God; they are inseparable aspects of His one being. A God who is love without holiness is sentimental; a God who is holiness without love is terrifying. Scripture holds them together at the cross.',
          },
          {
            heading: 'The Trinity',
            body:
              'The one God exists eternally as Father, Son, and Holy Spirit — three distinct persons, one divine essence. The doctrine is not a contradiction but a mystery revealed in Scripture and confessed by the church. It shapes our worship, our salvation, and our understanding of love as relational.',
          },
        ],
        references: ['Exodus 34:6–7', 'Isaiah 6:1–8', 'Matthew 28:19', '2 Corinthians 13:14'],
        reflection: ['Which attribute of God do you most need to trust today?'],
        review: ['Why must God’s love and holiness be held together?', 'What does the Trinity reveal about God’s nature?'],
        readings: [{ label: 'Ligonier — doctrine of God', url: 'https://www.ligonier.org/' }],
        summary: 'God is one in being and three in persons, perfectly holy and perfectly loving.',
      },
      {
        id: 'st-3',
        title: 'Christ and Salvation',
        objective: 'To understand the person of Christ and the major facets of His saving work.',
        minutes: 22,
        sections: [
          {
            heading: 'Fully God, fully human',
            body:
              'Jesus Christ is one person with two natures, divine and human, without confusion or mixture. The Council of Chalcedon (AD 451) articulated this in response to distortions. His full humanity makes Him able to represent us; His full deity makes His sacrifice sufficient. The incarnation is the hinge of salvation.',
          },
          {
            heading: 'The work of Christ',
            body:
              'Scripture describes Christ’s work with several images: sacrifice, redemption, reconciliation, justification, adoption, and victory. No single image exhausts it. Evangelicals differ on the precise logic of the atonement, but the New Testament consistently presents the cross as God’s saving action for sinners, received by grace through faith.',
          },
        ],
        references: ['John 1:1–18', 'Colossians 2:9', 'Hebrews 2:14–18', 'Romans 3:21–26'],
        reflection: ['Which image of Christ’s work means most to you right now? Why?'],
        review: ['Why does Christ need to be fully human and fully divine?', 'Name three biblical images of salvation.'],
        readings: [{ label: 'The Gospel Coalition — Christology', url: 'https://www.thegospelcoalition.org/' }],
        summary: 'The incarnate Son saves through His life, death, resurrection, and intercession.',
      },
    ],
  },
  {
    id: 'old-testament',
    title: 'Understanding the Old Testament',
    description: 'A guided orientation to the Law, the Prophets, and the Writings, with Christ as the goal.',
    level: 'Growing',
    theme: 'Old Testament introduction',
    lessons: [
      {
        id: 'ot-1',
        title: 'The Pentateuch',
        objective: 'To see the first five books as the foundation of covenant, worship, and hope.',
        minutes: 20,
        sections: [
          {
            heading: 'Creation to covenant',
            body:
              'Genesis begins with God’s good creation and humanity’s fall, then narrows to Abraham and the promise of blessing for all nations. Exodus delivers Israel from Egypt and forms them as a covenant people at Sinai. Leviticus teaches holiness and atonement; Numbers records the wilderness journey; Deuteronomy renews the covenant on the edge of the land.',
          },
          {
            heading: 'Law as gift',
            body:
              'The Torah is not a ladder to climb but a gift that shapes a redeemed people. Its laws concern worship, justice, sexuality, and community. Christians read the Old Testament law through Christ, distinguishing what is fulfilled, what is abrogated, and what abides in the moral order. The ceremonial and civil codes are not directly imposed on the church, but they reveal God’s character.',
          },
        ],
        references: ['Genesis 12:1–3', 'Exodus 19–20', 'Leviticus 19:18', 'Deuteronomy 6:4–9'],
        reflection: ['How does seeing the law as gift change your reading of the Old Testament?'],
        review: ['What are the five books of the Pentateuch?', 'How should Christians read Old Testament law?'],
        readings: [{ label: 'BibleProject — Torah series', url: 'https://bibleproject.com/explore/' }],
        summary: 'The Pentateuch establishes the story, covenant, and worship that the rest of the Bible assumes.',
      },
      {
        id: 'ot-2',
        title: 'History and Prophets',
        objective: 'To follow Israel’s history and hear the prophets as covenant messengers of judgment and hope.',
        minutes: 22,
        sections: [
          {
            heading: 'From conquest to exile',
            body:
              'Joshua, Judges, Samuel, and Kings trace Israel’s life in the land: gift, failure, monarchy, division, and exile. The prophets interpret these events covenantally. They call Israel back to faithfulness, denounce injustice and idolatry, and announce both judgment and a future restoration.',
          },
          {
            heading: 'Prophetic hope',
            body:
              'The prophets are not primarily fortune-tellers. They speak God’s word into their own historical moment, and their promises often have multiple horizons. A near fulfillment (return from exile) can point to a greater fulfillment in Christ and the new creation. Reading the prophets requires attention to historical setting, literary form, and the Bible’s larger story.',
          },
        ],
        references: ['1 Samuel 8', '2 Kings 17', 'Isaiah 1:1–20', 'Jeremiah 31:31–34', 'Amos 5:24'],
        reflection: ['Which prophetic critique of injustice speaks most urgently today?'],
        review: ['What was the role of a prophet?', 'How should we handle promises with multiple fulfillments?'],
        readings: [{ label: 'BibleProject — Prophets', url: 'https://bibleproject.com/explore/' }],
        summary: 'The prophets read Israel’s history through the covenant and point beyond judgment to restoration.',
      },
      {
        id: 'ot-3',
        title: 'Wisdom and Psalms',
        objective: 'To pray and live wisely through Israel’s poetry and wisdom literature.',
        minutes: 18,
        sections: [
          {
            heading: 'The Psalms',
            body:
              'The Psalter is Israel’s prayer book and the church’s. It includes praise, lament, thanksgiving, confession, and imprecation. The Psalms give language to joy and pain and teach us to bring the whole of life before God. Many psalms are fulfilled in Christ, who prayed them and embodies their hope.',
          },
          {
            heading: 'Wisdom literature',
            body:
              'Proverbs, Job, Ecclesiastes, and Song of Songs explore the fear of the Lord, suffering, the limits of human knowledge, and love. Wisdom is not a formula for success; it is skill for living in God’s world. Job and Ecclesiastes resist simplistic answers and teach us to trust God in mystery.',
          },
        ],
        references: ['Psalm 1', 'Psalm 22', 'Proverbs 1:1–7', 'Job 42:1–6', 'Ecclesiastes 12:13–14'],
        reflection: ['Choose a psalm of lament and pray it in your own words.'],
        review: ['What is the purpose of lament?', 'How is biblical wisdom different from a success formula?'],
        readings: [{ label: 'BibleProject — Wisdom and Psalms', url: 'https://bibleproject.com/explore/' }],
        summary: 'Poetry and wisdom teach us to fear God, pray honestly, and live skillfully in a complicated world.',
      },
    ],
  },
  {
    id: 'new-testament',
    title: 'Understanding the New Testament',
    description: 'The Gospels, the growth of the church, and the letters that shaped the first Christians.',
    level: 'Growing',
    theme: 'New Testament introduction',
    lessons: [
      {
        id: 'nt-1',
        title: 'The Four Gospels',
        objective: 'To read each Gospel as a distinct witness to the one Christ.',
        minutes: 20,
        sections: [
          {
            heading: 'One Gospel, four portraits',
            body:
              'Matthew, Mark, Luke, and John each proclaim the good news of Jesus with different emphases and audiences. Matthew highlights fulfillment and the kingdom; Mark emphasizes the suffering Son of God and discipleship; Luke emphasizes salvation for the poor and outsiders; John presents Jesus as the divine Word and the giver of life. Differences are not contradictions but complementary testimony.',
          },
          {
            heading: 'Reading a Gospel well',
            body:
              'Read a Gospel as a whole, not as isolated sayings. Notice structure, repetition, and narrative flow. Ask what the Evangelist is emphasizing about Jesus and what response he seeks. Historical context helps, but the Gospels are theological narratives before they are biographies in the modern sense.',
          },
        ],
        references: ['Mark 1:1', 'Luke 1:1–4', 'John 20:30–31', 'Matthew 1:1'],
        reflection: ['Read one Gospel straight through over several weeks and note its distinct portrait of Jesus.'],
        review: ['Why are there four Gospels?', 'What is one distinctive emphasis of each Evangelist?'],
        readings: [{ label: 'BibleProject — Gospels', url: 'https://bibleproject.com/explore/' }],
        summary: 'The four Gospels are Spirit-inspired witnesses that together present the one Christ.',
      },
      {
        id: 'nt-2',
        title: 'Acts and Paul',
        objective: 'To understand the Spirit-empowered mission of the early church and the shape of Paul’s letters.',
        minutes: 22,
        sections: [
          {
            heading: 'Acts',
            body:
              'Acts continues Luke’s Gospel, tracing the Gospel from Jerusalem to Rome through the power of the Holy Spirit. It shows the church’s growth, the inclusion of Gentiles, and the tensions that followed. Acts is not a blueprint for every detail of church life, but it reveals the Spirit’s work and the apostolic mission.',
          },
          {
            heading: 'Paul’s letters',
            body:
              'Paul writes to real churches facing real problems. His letters combine theology, pastoral care, and ethical instruction. Read each letter as a whole, identify the occasion, and follow the argument. Justification by faith, life in the Spirit, the body of Christ, and the hope of glory are central themes, but each letter has its own emphasis.',
          },
        ],
        references: ['Acts 1:8', 'Acts 15:1–21', 'Romans 1:16–17', 'Ephesians 2:11–22'],
        reflection: ['How does the Holy Spirit’s work in Acts encourage and challenge you?'],
        review: ['What is the structure of Acts?', 'Why is it important to read a letter as a whole?'],
        readings: [{ label: 'BibleProject — Acts and Paul', url: 'https://bibleproject.com/explore/' }],
        summary: 'Acts and the epistles show the risen Christ building His church by His Spirit through the apostolic witness.',
      },
      {
        id: 'nt-3',
        title: 'Hebrews, General Epistles, and Revelation',
        objective: 'To hear the call to perseverance, holiness, and hope in the New Testament’s later writings.',
        minutes: 20,
        sections: [
          {
            heading: 'Perseverance and holiness',
            body:
              'Hebrews presents Jesus as the better priest, sacrifice, and covenant, calling believers to hold fast. James emphasizes faith that works, control of the tongue, and care for the vulnerable. 1 Peter addresses suffering exiles with hope; 1 John tests claims to faith by love and obedience. The letters are pastoral responses to specific pressures.',
          },
          {
            heading: 'Revelation',
            body:
              'Revelation is a prophetic apocalypse, full of symbols drawn from the Old Testament. It reveals the Lamb who was slain as the true King, the conflict between the church and the powers of evil, and the final victory of God. Interpreters differ on the timing and referents of its visions; the central message is clear: hold fast, worship the Lamb, and hope in the new creation.',
          },
        ],
        references: ['Hebrews 4:14–16', 'James 1:19–27', '1 Peter 2:11–25', 'Revelation 5:1–14'],
        reflection: ['Which of these letters speaks most directly to your current season?'],
        review: ['What is the main argument of Hebrews?', 'How should we read Revelation responsibly?'],
        readings: [
          { label: 'BibleProject — Revelation', url: 'https://bibleproject.com/explore/' },
          { label: 'The Gospel Coalition — Revelation', url: 'https://www.thegospelcoalition.org/' },
        ],
        summary: 'The later New Testament writings call the church to endure in faith, love, and hope.',
      },
    ],
  },
  {
    id: 'life-of-jesus',
    title: 'The Life and Teachings of Jesus',
    description: 'The kingdom, the parables, the cross, and the resurrection at the center of discipleship.',
    level: 'Foundation',
    theme: 'Christology',
    lessons: [
      {
        id: 'jesus-1',
        title: 'The Kingdom Has Come Near',
        objective: 'To understand Jesus’ proclamation of the kingdom as God’s saving reign breaking into history.',
        minutes: 20,
        sections: [
          {
            heading: 'What is the kingdom?',
            body:
              'The kingdom of God is God’s dynamic reign — His rule bringing justice, mercy, healing, and restoration. It is not primarily a place but a power and a relationship. Jesus announces that the kingdom has come near in His person. His healings, exorcisms, and table fellowship are signs of its arrival.',
          },
          {
            heading: 'Already and not yet',
            body:
              'The kingdom is present in Jesus and will be consummated at His return. Christians live in the overlap: forgiven and being transformed, experiencing foretastes of the new creation while still groaning. This tension shapes our hope and our mission.',
          },
        ],
        references: ['Mark 1:14–15', 'Luke 4:16–21', 'Matthew 13:31–33', 'Revelation 21:1–5'],
        reflection: ['Where do you see signs of the kingdom’s presence and where do you long for its fullness?'],
        review: ['What is the kingdom of God?', 'What does “already and not yet” mean?'],
        readings: [{ label: 'BibleProject — Kingdom of God', url: 'https://bibleproject.com/explore/' }],
        summary: 'Jesus embodies and announces God’s reign, already present and still coming.',
      },
      {
        id: 'jesus-2',
        title: 'Parables and the Heart',
        objective: 'To learn to read Jesus’ parables as kingdom invitations that reveal and challenge the heart.',
        minutes: 20,
        sections: [
          {
            heading: 'Stories that subvert',
            body:
              'Parables are not simple moral tales with one obvious meaning. They are vivid comparisons drawn from everyday life that invite hearers to see God’s kingdom in a new way. Often they contain a surprise — an unexpected grace, a shocking reversal, or a warning. The point is usually found at the end, in the response of a character or the shock of the hearer.',
          },
          {
            heading: 'Hearing rightly',
            body:
              'Parables can reveal truth to the receptive and conceal it from the hard-hearted. Jesus’ explanations to the disciples show that understanding is a gift, not an achievement. Parables also expose our own hearts: Are we the good soil, the older brother, the Pharisee, or the neighbor who walks by?',
          },
        ],
        references: ['Luke 15:1–32', 'Luke 10:25–37', 'Matthew 13:1–23', 'Mark 4:10–12'],
        reflection: ['Which parable unsettles you most? What is Jesus inviting you to see?'],
        review: ['Why are parables more than simple moral stories?', 'What role does the hearer’s heart play?'],
        readings: [{ label: 'BibleProject — Parables', url: 'https://bibleproject.com/explore/' }],
        summary: 'Parables reveal the kingdom and the heart at the same time.',
      },
      {
        id: 'jesus-3',
        title: 'The Cross and the Empty Tomb',
        objective: 'To follow Jesus to the cross and resurrection as the climax of His life and the foundation of ours.',
        minutes: 22,
        sections: [
          {
            heading: 'The way of the cross',
            body:
              'Jesus’ entire ministry points toward Jerusalem. He is the suffering Servant who gives His life as a ransom (Mark 10:45). The cross is not a defeat but the means of salvation. It reveals God’s justice and love, and it defines discipleship: those who follow Jesus take up their cross.',
          },
          {
            heading: 'The resurrection',
            body:
              'The empty tomb and the appearances are the turning point of the Gospel. The risen Jesus is not a ghost; He eats, speaks, and commissions. His resurrection guarantees our justification, our future resurrection, and the renewal of creation. It is the reason the church has a message at all.',
          },
        ],
        references: ['Mark 8:31–38', 'Luke 22–24', '1 Corinthians 15:3–8', 'Romans 6:4–11'],
        reflection: ['What would change in your life if you truly lived from the empty tomb?'],
        review: ['Why did Jesus have to die?', 'What are three consequences of the resurrection for believers?'],
        readings: [{ label: 'BibleProject — Jesus', url: 'https://bibleproject.com/explore/' }],
        summary: 'The cross saves and the resurrection sends; both define the Christian life.',
      },
    ],
  },
  {
    id: 'early-church',
    title: 'The Early Church',
    description: 'Pentecost, community, persecution, and the mission that carried the Gospel to the nations.',
    level: 'Growing',
    theme: 'Church history',
    lessons: [
      {
        id: 'church-1',
        title: 'Pentecost and the New Community',
        objective: 'To understand the Spirit’s coming and the shape of the early church’s life together.',
        minutes: 18,
        sections: [
          {
            heading: 'The Spirit comes',
            body:
              'At Pentecost the risen Jesus pours out the Holy Spirit on His disciples, reversing Babel and empowering witness. The Spirit is not a force to be manipulated but the personal presence of God, creating boldness, unity, and understanding. Peter’s sermon interprets the event through Joel and the resurrection of Jesus.',
          },
          {
            heading: 'A new community',
            body:
              'Acts 2:42 describes the church’s devotion: apostles’ teaching, fellowship, breaking of bread, and prayer. They share possessions generously and meet with glad and humble hearts. This is not a blueprint for forced communism but a picture of grace creating radical generosity.',
          },
        ],
        references: ['Acts 2:1–47', 'Joel 2:28–32', '1 Corinthians 12:4–13', 'Ephesians 2:11–22'],
        reflection: ['Which mark of the early church is most absent or most needed in your community?'],
        review: ['What does Pentecost tell us about the Holy Spirit?', 'What characterized the early church’s life?'],
        readings: [{ label: 'BibleProject — Acts', url: 'https://bibleproject.com/explore/' }],
        summary: 'The Spirit creates a new people devoted to teaching, fellowship, the table, and prayer.',
      },
      {
        id: 'church-2',
        title: 'Mission to the Nations',
        objective: 'To trace the Gospel’s movement beyond Jerusalem and learn from the early church’s courage.',
        minutes: 20,
        sections: [
          {
            heading: 'From Jerusalem to Rome',
            body:
              'Acts shows the Gospel crossing boundaries: Samaritans, an Ethiopian official, a Roman centurion, and Gentiles in Antioch. The Jerusalem council (Acts 15) affirms that Gentiles are saved by grace without becoming Jews. This was a costly, contested decision that shaped the church’s identity.',
          },
          {
            heading: 'Suffering and witness',
            body:
              'The early church grew through persecution, not despite it. Stephen’s martyrdom scatters the church and spreads the Gospel. Paul’s missionary journeys combine preaching, church planting, and suffering. The book of Acts ends with Paul in Rome, proclaiming the kingdom openly — a sign that the Gospel cannot be imprisoned.',
          },
        ],
        references: ['Acts 8:1–25', 'Acts 10:1–48', 'Acts 15:1–35', 'Acts 28:30–31'],
        reflection: ['What boundary is God calling you to cross with the Gospel?'],
        review: ['Why was the Jerusalem council important?', 'How did persecution affect the early church?'],
        readings: [{ label: 'BibleProject — Acts', url: 'https://bibleproject.com/explore/' }],
        summary: 'The Spirit sends a suffering, courageous church to the ends of the earth.',
      },
    ],
  },
  {
    id: 'doctrine-life',
    title: 'Christian Doctrine and Practical Living',
    description: 'How the Spirit, the church, and Christian hope shape everyday faithfulness.',
    level: 'Growing',
    theme: 'Christian living',
    lessons: [
      {
        id: 'life-1',
        title: 'The Spirit and Holiness',
        objective: 'To understand sanctification as the Spirit’s work of forming Christlike character.',
        minutes: 20,
        sections: [
          {
            heading: 'The Spirit’s work',
            body:
              'The Holy Spirit indwells believers, assures them of adoption, produces fruit, and empowers gifts. Sanctification is not self-improvement; it is the Spirit’s transforming work, pursued through faith, Scripture, prayer, and community. We are called to work out our salvation because God is at work in us (Philippians 2:12–13).',
          },
          {
            heading: 'Fruit, not merely effort',
            body:
              'The fruit of the Spirit (Galatians 5:22–23) describes character, not a checklist of achievements. It grows in relationship with Christ. Effort and grace are not enemies: grace motivates effort, and effort depends on grace. Growth is usually gradual, marked by repentance and hope.',
          },
        ],
        references: ['Galatians 5:16–26', 'Romans 8:9–17', 'Philippians 2:12–13', 'John 15:1–11'],
        reflection: ['Which fruit of the Spirit is the Spirit most cultivating in you right now?'],
        review: ['What is sanctification?', 'How do grace and effort relate in growth?'],
        readings: [{ label: 'Desiring God — sanctification', url: 'https://www.desiringgod.org/' }],
        summary: 'Holiness is the Spirit’s fruit, grown through abiding in Christ and faithful obedience.',
      },
      {
        id: 'life-2',
        title: 'Church and Mission',
        objective: 'To see the local church as the Spirit’s primary means of formation and mission.',
        minutes: 18,
        sections: [
          {
            heading: 'The body',
            body:
              'The church is Christ’s body, a covenant community gathered around Word, baptism, and the Lord’s Supper. Every member has gifts for the common good. Isolation is not a valid Christian ideal. The church is both a place of belonging and a witness to the world.',
          },
          {
            heading: 'Sent',
            body:
              'Mission is not only a program; it is the identity of the church. We are sent as witnesses in ordinary life — through hospitality, work, suffering, and words. The local church is the visible display of God’s wisdom to the powers (Ephesians 3:10).',
          },
        ],
        references: ['Acts 2:42–47', '1 Corinthians 12:12–27', 'Ephesians 3:1–13', 'Hebrews 10:24–25'],
        reflection: ['How are you using your gifts for the good of your church?'],
        review: ['What are the marks of a healthy church?', 'How is every Christian a witness?'],
        readings: [{ label: 'The Gospel Coalition — church', url: 'https://www.thegospelcoalition.org/' }],
        summary: 'The church is the Spirit’s family and the Gospel’s visible witness.',
      },
      {
        id: 'life-3',
        title: 'Hope and Endurance',
        objective: 'To face suffering and the future with resurrection hope and faithful endurance.',
        minutes: 20,
        sections: [
          {
            heading: 'Hope in suffering',
            body:
              'The New Testament does not promise a life without suffering. It promises that suffering is not the final word. Hope is anchored in the risen Christ and the coming renewal of all things. Lament and hope belong together; the Psalms teach us to bring raw grief to God.',
          },
          {
            heading: 'Faithful until the end',
            body:
              'Endurance is not passive resignation. It is active faithfulness in ordinary obedience, community, and prayer. The promise of Christ’s return gives urgency and patience. We do not know the day or hour, so we watch, serve, and love.',
          },
        ],
        references: ['Romans 8:18–39', '1 Peter 1:3–9', '2 Corinthians 4:16–18', 'Revelation 21:1–5'],
        reflection: ['What suffering do you need to bring to God with hope rather than denial?'],
        review: ['How does resurrection hope change the way we face suffering?', 'What does faithful endurance look like?'],
        readings: [{ label: 'BibleProject — New creation', url: 'https://bibleproject.com/explore/' }],
        summary: 'Hope holds us steady until the day when every tear is wiped away.',
      },
    ],
  },
]

export const allLessons = COURSES.flatMap(course => course.lessons.map(lesson => ({ ...lesson, courseId: course.id })))
