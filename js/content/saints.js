// Patron saints: profile page content, daily facts/quotes, prayers, and
// how each one's cartoon mascot looks.
//
// Notes on sources and honesty:
//  • "Legend" marks stories handed down by tradition that historians can't verify.
//  • Quotes marked attributed: true are widely credited to the saint but the
//    original source is uncertain.
//  • Prayers marked composed: true were written for this app in the traditional
//    style, because no single official prayer exists. Everything else is traditional.

import { EXTRA } from "./saints-extra.js";

export const SAINTS = {
  // ─────────────────────────────────────────────── St. Michael
  michael: {
    name: "St. Michael the Archangel",
    short: "St. Michael",
    tagline: "Prince of the heavenly host",
    feast: "September 29 (Michaelmas, with Sts. Gabriel and Raphael)",
    lived: "An archangel: a spirit created by God, not a human being",
    image: "img/puzzles/michael.jpg",
    mascot: { kind: "angel", skin: "#f3d2b3", hair: "#c98a2b", robe: "#2f6db5", trim: "#e9c46a", wings: true, prop: "sword", armor: true },
    voice: [
      "Mi-ka-El means \"Who is like God?\" Nobody. So let's go talk to Him.",
      "I've stood guard since before the world began. Ten minutes for five decades is very doable.",
      "Every Hail Mary is a step forward. Let's march.",
      "Defend us in battle: that includes the battle with the snooze button.",
    ],
    story: [
      "Michael is one of only three angels named in the Catholic Bible, with Gabriel and Raphael. His name in Hebrew, Mi-ka-El, is a question: \"Who is like God?\" The answer is meant to be obvious. Tradition holds that this was his battle cry when Lucifer, in pride, refused to serve God.",
      "In the Book of Daniel he is \"Michael, one of the chief princes\" and \"the great prince, who standeth for the children of thy people\" (Daniel 10:13; 12:1), the protector of God's people. The Letter of Jude says he contended with the devil over the body of Moses and would not even insult him, saying only, \"The Lord command thee\" (Jude 1:9).",
      "In Revelation 12 he leads the war in heaven: \"Michael and his angels fought with the dragon,\" and the dragon, \"that old serpent, who is called the devil and Satan,\" was cast down. This passage is the source of the famous image of Michael in armor, standing on the devil with sword or spear raised.",
      "Church tradition gives him four roles: to fight Satan, to rescue the souls of the faithful at the hour of death, to be the champion of God's people (first Israel, then the Church), and to bring souls to judgment. That last role is why he is often painted holding scales.",
      "Advent connection: Revelation 12 is about a woman clothed with the sun who gives birth to a son. The dragon waits to devour the child, and Michael's victory protects them. The Church reads this passage on the feast of the Assumption, and Christians have long seen the woman as Mary and the child as Jesus.",
    ],
    miracles: [
      { title: "Monte Gargano, Italy (c. 490)", legend: true, text: "A rich man's bull ran off into a mountain cave. When he shot an arrow at it, the arrow turned around in the air and struck him. The bishop of Siponto fasted and prayed, and Michael appeared, saying the cave was under his protection. When the bishop came to consecrate it, Michael said he had already done so himself. It is still a major shrine and the only church in the world said to be consecrated by an angel." },
      { title: "The end of the plague in Rome (590)", legend: true, text: "During a terrible plague, Pope St. Gregory the Great led a penitential procession through Rome. As it passed Hadrian's tomb, he saw Michael on top of it, putting his sword back in its sheath, and the plague ended. The building has been called Castel Sant'Angelo (Castle of the Holy Angel) ever since, and a bronze statue of Michael sheathing his sword stands on top." },
      { title: "Mont-Saint-Michel, France (708)", legend: true, text: "Michael appeared to St. Aubert, bishop of Avranches, and told him to build a church on a rocky island off the Normandy coast. Aubert hesitated twice. The third time, the story goes, Michael pressed his finger against the bishop's head, leaving a mark. A skull with a hole in it, said to be Aubert's, is kept at the basilica in Avranches." },
      { title: "The miracle at Chonae (Colossae)", legend: true, text: "Pagans tried to destroy a church dedicated to Michael by diverting two rivers into it. A hermit named Archippus prayed, and Michael split the rock with a blow so the water poured into the chasm and the church was saved. The Eastern Churches still keep a feast for this on September 6." },
    ],
    patronage: ["Police officers", "Soldiers and the military", "Paramedics, EMTs, and firefighters", "The sick", "The dying", "Grocers", "Mariners", "Kyiv, Ukraine (he is on the city's coat of arms)", "Brussels, Belgium", "Protection against evil"],
    facts: [
      "Michael is not technically a saint in the usual sense. He is an angel, a pure spirit who was never human. Angels are called saints because they are holy and in heaven.",
      "Pope Leo XIII wrote the Prayer to St. Michael in 1886 and ordered it said after every Low Mass. Parishes everywhere did so until 1964, and many have brought it back.",
      "In 2013 Pope Francis, with Pope Emeritus Benedict XVI present, consecrated Vatican City to St. Michael and blessed a new statue of him in the Vatican Gardens.",
      "Mont-Saint-Michel sits on a tidal island. At high tide it becomes an island, and the tides there are among the strongest in Europe.",
      "Michaelmas (Sept 29) was one of the \"quarter days\" in England, when rents were due and school and university terms began. Oxford and Cambridge still call their autumn term \"Michaelmas term.\"",
      "The Chaplet of St. Michael has nine salutations, one for each choir of angels. Tradition says Michael gave it to a Portuguese Carmelite nun, Antonia d'Astonac, in 1751.",
      "In art, Michael's three classic symbols are armor, a sword or spear, and the scales of judgment.",
      "There is an old English tradition that blackberries shouldn't be picked after Michaelmas, because the devil, cast out of heaven, landed in a bramble bush and spat on them.",
    ],
    quotes: [
      { text: "Michael and his angels fought with the dragon… and that great dragon was cast out, that old serpent, who is called the devil and Satan.", src: "Revelation 12:7, 9" },
      { text: "But when Michael the archangel, disputing with the devil, contended about the body of Moses, he durst not bring against him the judgment of railing speech, but said: The Lord command thee.", src: "Jude 1:9" },
      { text: "At that time shall Michael rise up, the great prince, who standeth for the children of thy people.", src: "Daniel 12:1" },
    ],
    prayer: {
      title: "Prayer to St. Michael",
      source: "Pope Leo XIII, 1886",
      text: "Saint Michael the Archangel, defend us in battle. Be our protection against the wickedness and snares of the devil. May God rebuke him, we humbly pray; and do thou, O Prince of the heavenly host, by the power of God, cast into hell Satan and all the evil spirits who prowl about the world seeking the ruin of souls. Amen.",
    },
    novena: {
      title: "Novena to St. Michael",
      when: "Traditionally September 20–28, before Michaelmas, but it can be prayed any nine days.",
      how: "Each day, pray the prayer below, then the Prayer to St. Michael, one Our Father, one Hail Mary, and one Glory Be.",
      composed: true,
      text: "Glorious St. Michael, prince of the heavenly armies, you stood firm when others fell and cried out, \"Who is like God?\" Stand beside me now. Guard my family from every danger to body and soul. Give me courage to choose what is right when it is hard, humility to remember that every good thing comes from God, and peace at the hour of my death. I place this intention in your hands: (mention your request). Present it to the Lord, and help me accept His answer with trust. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Vitus
  vitus: {
    name: "St. Vitus",
    short: "St. Vitus",
    tagline: "Boy martyr, one of the Fourteen Holy Helpers",
    feast: "June 15",
    lived: "c. 290 – c. 303, Sicily and southern Italy",
    image: "img/puzzles/vitus.jpg",
    mascot: { kind: "boy", skin: "#e8b98f", hair: "#5a3a1e", robe: "#b8323a", trim: "#e9c46a", prop: "rooster", pet: "dog" },
    voice: [
      "Say hi to my dog! I'm the patron of dogs, so he comes everywhere. Now, rosary time.",
      "I'm the patron saint against oversleeping. So, are you awake? Good. Rosary time.",
      "I was about twelve when I stood up to an emperor. You can stand up to the couch.",
      "My rooster says it's time to pray. He's very insistent.",
      "Patron of dancers and comedians, but even I take prayer seriously. Mostly.",
    ],
    story: [
      "Almost everything known about Vitus comes from an ancient account of his martyrdom, written a few centuries after his death and full of legend. The core is very old and very widespread: a Christian boy from Sicily, killed with his tutor and nurse during the persecution of Emperor Diocletian, around the year 303.",
      "According to that account, Vitus was the son of a pagan Sicilian nobleman named Hylas. He was raised by his nurse Crescentia and her husband Modestus, who were secretly Christians and had him baptized. By about age seven he was devoted to Christ and was already said to heal the sick.",
      "His father was furious and tried everything to make him give up his faith: beatings, threats, even tempting him with parties and entertainers. When that failed, he handed Vitus over to the local governor. Warned by an angel, Vitus, Modestus, and Crescentia escaped by boat to Lucania, in southern Italy.",
      "His reputation as a healer spread, and he was summoned to Rome to help the emperor's son, who was tormented by an evil spirit. Vitus freed him. But when Diocletian demanded that he offer sacrifice to the Roman gods in thanks, Vitus refused.",
      "He was tortured: plunged into a cauldron of boiling oil and pitch, from which he climbed out unharmed, and thrown to a lion that lay down and licked his feet. According to the story, an angel finally freed the three during a violent storm, and they returned to Lucania, where they died of their wounds. Vitus was probably about twelve or thirteen.",
      "His relics travelled north to France and then to Corvey Abbey in Germany (836), and from there his cult spread across Germany, Bohemia, and the Slavic lands. That is why a Sicilian boy is the patron of Prague.",
    ],
    miracles: [
      { title: "Healing the emperor's son", legend: true, text: "Brought to Rome, the boy prayed over Diocletian's son, who was possessed, and the evil spirit left him. Diocletian's gratitude lasted only until Vitus refused to worship the Roman gods." },
      { title: "Unharmed in the cauldron", legend: true, text: "He was thrown into a cauldron of boiling oil, molten lead, and pitch, and came out untouched, \"as if from a bath.\" The cauldron became his most famous symbol in art." },
      { title: "The lion that wouldn't attack", legend: true, text: "Starved lions were set on him, and instead of attacking they lay down at his feet and licked them, like the story of Daniel." },
      { title: "Rescued by an angel", legend: true, text: "After he was stretched on the rack, a sudden storm with an earthquake shook Rome, knocking down pagan temples. An angel led Vitus, Modestus, and Crescentia back to Lucania." },
      { title: "Healings after his death", legend: false, text: "For centuries people with epilepsy, nervous disorders, and \"the dancing sickness\" made pilgrimages to his shrines and reported cures. That devotion is what made him one of the Fourteen Holy Helpers, the saints medieval Germans called on for specific illnesses." },
    ],
    patronage: ["Dancers", "Actors, comedians, and entertainers", "People with epilepsy and nervous disorders", "Against oversleeping (people prayed to him to wake on time)", "Dogs, and protection against dog bites and rabies", "Protection against storms and lightning", "Young people", "Bohemia and Prague", "Mazara del Vallo, Sicily"],
    facts: [
      "St. Vitus Cathedral in Prague began as a small round church built around 930 by St. Wenceslaus, the \"Good King Wenceslas\" of the Christmas carol, to hold a relic of Vitus's arm.",
      "The Gothic cathedral that replaced it took almost 600 years to finish: started in 1344, completed in 1929. It holds the tomb of St. Wenceslaus and the Bohemian crown jewels.",
      "\"St. Vitus' Dance\" is an old name for a disorder that causes jerky, involuntary movements, now called Sydenham's chorea. People suffering from it used to visit his shrines to pray for a cure.",
      "In parts of medieval Germany, people danced in front of his statue on his feast day, believing it would keep them healthy for the coming year.",
      "His symbol is a rooster. It may come from the custom of offering roosters at his shrines, and it fits his patronage against oversleeping.",
      "His name comes from the Latin for \"life\" (vita). He is Veit in German, Vito in Italian, Vít in Czech, Guy in French, and Vid in Croatian and Serbian.",
      "In Serbia, his feast is Vidovdan (June 28 on the modern calendar), one of the country's most important national days. The Battle of Kosovo was fought on it in 1389.",
      "He was martyred together with Modestus, his tutor, and Crescentia, his nurse, so the three share a feast day.",
      "He is one of the Fourteen Holy Helpers, a group of saints popular in Germany since the Black Death, each invoked for a particular need.",
    ],
    quotes: [
      { text: "I know no god but the one God, the Father of our Lord Jesus Christ, and Him I will serve.", src: "Words given to him in his Acts (the legendary account of his martyrdom)", attributed: true },
      { text: "Let no man despise thy youth: but be thou an example of the faithful in word, in conversation, in charity, in faith, in chastity.", src: "1 Timothy 4:12, a verse often linked with young martyrs like Vitus" },
    ],
    prayer: {
      title: "Prayer to St. Vitus",
      composed: true,
      text: "St. Vitus, faithful young martyr, you were not afraid to say no to an emperor because you had already said yes to Christ. Help me to be brave about my faith and not embarrassed by it. Keep me healthy in body and mind, help me to rise each morning ready to serve God, and protect all who suffer from seizures, tremors, and illnesses of the nerves. Pray that I, like you, may keep my joy even when life is hard. Amen.",
    },
    novena: {
      title: "Novena to St. Vitus",
      when: "Traditionally June 6–14, before his feast, or any nine days of need.",
      how: "Each day, pray the prayer below, followed by an Our Father, a Hail Mary, and a Glory Be.",
      composed: true,
      text: "Glorious St. Vitus, you trusted God so completely as a boy that neither your father's anger nor boiling oil nor hungry lions could shake you. God worked wonders through your prayers for the sick and the troubled. I come to you now with confidence. Intercede for me before the Lord, and obtain for me this grace, if it is for my good: (mention your request). Give me also a share in your courage and your joy. St. Vitus, St. Modestus, and St. Crescentia, pray for us. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Gemma Galgani
  gemma: {
    name: "St. Gemma Galgani",
    short: "St. Gemma",
    tagline: "The Flower of Lucca, daughter of the Passion",
    feast: "April 11",
    lived: "March 12, 1878 – April 11, 1903, Lucca, Italy",
    image: "img/puzzles/gemma.jpg",
    mascot: { kind: "girl", skin: "#f1cfb0", hair: "#2b1d16", robe: "#2d2a32", trim: "#e9c46a", prop: "heart", bun: true },
    voice: [
      "My guardian angel used to scold me when I got lazy about prayer. Consider this a friendly scolding.",
      "Jesus waited all day to hear from you. Don't keep Him waiting!",
      "Fifty Hail Marys is fifty little gifts. Shall we wrap some?",
      "I talked to my angel like a best friend. Talk to Mary like that today.",
    ],
    story: [
      "Gemma was born near Lucca, in Tuscany, one of eight children of Enrico Galgani, a pharmacist, and his wife Aurelia. Her name means \"gem.\" Her mother taught her to pray and told her about heaven. Aurelia died of tuberculosis when Gemma was seven, and Gemma later said that at her Confirmation she heard a voice ask, \"Will you give me your mother?\" and answered yes.",
      "She was a bright student, generous with the poor, and known for her intense prayer. When she was a teenager her father fell into debt and died in 1897, leaving the family penniless. Gemma took on caring for her younger siblings.",
      "In 1899 she became gravely ill with what doctors diagnosed as spinal tuberculosis and meningitis. She was given up for dead. She prayed a novena to St. Margaret Mary Alacoque, and the Passionist St. Gabriel of Our Lady of Sorrows, whom she said had appeared to her, encouraged her. On the first Friday of March 1899 she was suddenly and completely cured.",
      "That June, on the eve of the feast of the Sacred Heart, wounds like Christ's appeared in her hands, feet, and side: the stigmata. They returned most weeks from Thursday evening to Friday afternoon. She also experienced frequent ecstasies, and the people with her wrote down what she said.",
      "She longed to be a Passionist nun but was turned down because of her health. From 1900 she lived with the Giannini family in Lucca, who took her in as a daughter. Her spiritual director, the Passionist Fr. Germano Ruoppolo, carefully tested her experiences and later wrote her biography.",
      "She fell ill with tuberculosis in 1902 and died on Holy Saturday, April 11, 1903, at age 25. She was canonized by Pope Pius XII in 1940, only 37 years after her death.",
    ],
    miracles: [
      { title: "Her own healing (1899)", text: "Bedridden with spinal tuberculosis and meningitis, she made a novena to St. Margaret Mary Alacoque and was instantly cured on the first Friday of March. Her doctors had no explanation." },
      { title: "The stigmata", text: "From June 8, 1899, wounds appeared regularly in her hands, feet, and side, and disappeared afterward without scars. Doctors and priests examined them. The Church does not require belief in such signs, but canonized her for her heroic virtue." },
      { title: "Her guardian angel", legend: true, text: "Gemma said she could see her guardian angel and spoke with him as a friend, and he sometimes corrected her. The Giannini family reported that she sent letters to Fr. Germano in Rome by entrusting them to her angel." },
      { title: "Healings after her death", text: "Cures through her intercession were investigated and approved for her beatification (1933) and canonization (1940). Her shrine at the Passionist monastery in Lucca still receives many pilgrims." },
    ],
    patronage: ["Pharmacists (her father was one)", "Students", "People with back injuries and back pain", "People with headaches and migraines", "People who have lost their parents", "Those seeking purity", "Parachutists and paratroopers"],
    facts: [
      "She was canonized only 37 years after her death, very fast by the standards of the time. Some people who had known her personally were at the ceremony.",
      "Her letters and diary were published after her death, and many people still find them striking: she writes about Jesus with the simplicity of a teenager writing to someone she loves.",
      "She was never a nun. Gemma lived and died as a laywoman, in an ordinary house with a family that took her in.",
      "She is buried in the Passionist monastery church in Lucca, which is now the Shrine of St. Gemma.",
      "She once said that she wanted to be \"a little crucified one\" with Jesus. She loved the Passion so much that she is called the \"Daughter of the Passion.\"",
      "Her spiritual director described how the devil harassed her: knocking things over, appearing in disguise, and even spilling ink across her letters.",
      "St. Gemma was twenty-five when she died, about the same age as St. Thérèse of Lisieux, who died six years earlier.",
    ],
    quotes: [
      { text: "If you really want to love Jesus, first learn to suffer, because suffering teaches you to love.", src: "Attributed to St. Gemma", attributed: true },
      { text: "I feel a great desire to become good, a desire to please Jesus.", src: "From her letters", attributed: true },
      { text: "Jesus, I wish to love you so much.", src: "From her ecstasies, as recorded by those present", attributed: true },
    ],
    prayer: {
      title: "Prayer to St. Gemma",
      composed: true,
      text: "St. Gemma, you lost your mother young, knew poverty and sickness, and still loved Jesus with all your heart. You talked with your guardian angel as a friend and trusted God when nothing made sense. Pray for me when I am hurting or afraid. Help me to love Jesus more than my own comfort, to be kind to those who suffer, and to stay close to my own guardian angel. Obtain for me the grace I ask today, if it is God's will. Amen.",
    },
    novena: {
      title: "Novena to St. Gemma",
      when: "Traditionally April 2–10, before her feast, or any nine days.",
      how: "Each day, pray the prayer below, then three Glory Bes in thanksgiving for the graces God gave her.",
      composed: true,
      text: "O St. Gemma, in your short life God gave you great love for the Passion of His Son and a close friendship with your guardian angel. You were healed by faith and made strong in suffering. Look kindly on me and on my family. Present to the Sacred Heart of Jesus my request: (mention your request). If it is not for my good, ask for me whatever I need most, and give me your trust and your peace. St. Gemma, pray for us. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Rafqa (Rebecca)
  rafqa: {
    name: "St. Rafqa (Rebecca) of Himlaya",
    short: "St. Rafqa",
    tagline: "Lebanese nun who offered her suffering with Christ",
    feast: "March 23",
    lived: "June 29, 1832 – March 23, 1914, Lebanon",
    image: "img/puzzles/rafqa.jpg",
    mascot: { kind: "nun", skin: "#d9a77f", robe: "#1f1b24", veil: "#1f1b24", wimple: "#f3efe6", trim: "#e9c46a", prop: "cross" },
    voice: [
      "Rafqa is Arabic for Rebecca. I took the name to honor my mother. Now let's honor Our Mother.",
      "I prayed through blindness and pain. Today you just need a quiet corner and fifteen minutes.",
      "The rosary was my companion for years in the dark. It's a good friend to have.",
      "Offer it up, my dear, and start with the Creed.",
    ],
    story: [
      "Rafqa was born in the mountain village of Himlaya, Lebanon, to a Maronite Catholic family. She was baptized Boutrossieh (Petronilla). Her mother, whose name was Rafqa, died when she was six. Hard times followed: as a girl she was sent to work as a maid in a household in Damascus.",
      "When she came home, her father and stepmother each wanted her to marry a different relative. Rafqa wanted neither. She wanted to give her life to God. In 1853 she joined the Mariamettes (Daughters of Mary), a teaching congregation, taking the name Anissa (Agnes), and spent years teaching girls the faith.",
      "During the 1860 massacres of Christians in Lebanon, she was at Deir al-Qamar. The traditional account says she saved a little boy's life by hiding him under her robe.",
      "In 1871 she entered the strictly contemplative Lebanese Maronite Order, choosing the name Rafqa in honor of her mother. She was known for her obedience, silence, and joy.",
      "On Rosary Sunday in 1885 she prayed that she might share in Christ's sufferings. That night a terrible pain began in her head and eyes. Over the following years she went completely blind, and later her body became paralyzed and twisted. She spent her last years mostly lying in her cell at the monastery of St. Joseph in Jrabta, still praying, knitting, and thanking God.",
      "She died on March 23, 1914, after 29 years of suffering, which she never asked to be taken away. Pope St. John Paul II beatified her in 1985 and canonized her on June 10, 2001.",
    ],
    miracles: [
      { title: "The prayer that was answered (1885)", text: "On Rosary Sunday she asked God why He had never sent her illness, and asked to share in Christ's Passion. The suffering began that very night. Her sisters saw it as an answer, and she accepted it to the end." },
      { title: "Light over her grave", legend: true, text: "Soon after her death, sisters and local people reported a light shining over her grave, and a sister was cured of a throat ailment after praying there. Pilgrims began to come." },
      { title: "The cure that led to her beatification", text: "A woman with advanced uterine cancer, given no hope by her doctors, prayed to Rafqa in 1938 and was healed. After examination by doctors and theologians, the Church accepted this cure for her beatification in 1985." },
      { title: "Healing of the sick", text: "Her shrine at Jrabta, near Batroun, is a place of pilgrimage for Christians and Muslims, and many cures have been reported there, especially of eye and bone diseases." },
    ],
    patronage: ["The sick, especially people with chronic pain", "People who are blind or have eye diseases", "People with bone and joint illnesses", "Those who have lost their mothers", "Lebanon"],
    facts: [
      "\"Rafqa\" is the Arabic form of Rebecca, the wife of Isaac in Genesis. She chose it because it was her mother's name.",
      "She belonged to the Maronite Church, an Eastern Catholic Church centred in Lebanon. Maronites are fully Catholic and in communion with the Pope, but have their own liturgy, in Syriac and Arabic.",
      "She lived through 29 years of illness and was blind for most of them, yet her sisters said she was always cheerful and kept knitting socks for the community by touch.",
      "She was a teacher for nearly twenty years before becoming a cloistered nun.",
      "Her shrine is at the monastery of St. Joseph al-Dahr in Jrabta, in the mountains above Batroun, Lebanon.",
      "She, St. Charbel, and St. Nimatullah al-Hardini are the three great saints of the Lebanese Maronite Order.",
      "Pope John Paul II canonized her in 2001 and called her an example for everyone who suffers in body or soul.",
    ],
    quotes: [
      { text: "Why, O my God, have You distanced Yourself from me, and abandoned me? You have never visited me with sickness!", src: "Her prayer on Rosary Sunday, 1885, as recorded by her community" },
      { text: "I am not afraid, because I offered my sickness to God, and He is with me.", src: "Words remembered by her sisters", attributed: true },
    ],
    prayer: {
      title: "Prayer to St. Rafqa",
      composed: true,
      text: "St. Rafqa, you asked to share in the sufferings of Christ and you carried them for many years with patience and joy. Pray for all who are sick, in pain, or losing their sight, and for those who care for them. Teach me to accept what I cannot change, to offer my small sufferings with love, and to keep praying in the dark. Obtain for me the grace I ask today, if it is God's will. Amen.",
    },
    novena: {
      title: "Novena to St. Rafqa",
      when: "Traditionally March 14–22, before her feast, or any nine days, especially for the sick.",
      how: "Each day, pray the prayer below, then an Our Father, a Hail Mary, and a Glory Be.",
      composed: true,
      text: "O St. Rafqa, faithful bride of Christ, you gave up health, sight, and strength to be united with Jesus on the Cross. God has worked healing through your prayers for so many. I come to you with trust and ask you to bring my need before the Lord: (mention your request). Help me also to love God in whatever He sends, as you did. St. Rafqa, pray for us. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Teresa of Ávila
  teresa: {
    name: "St. Teresa of Ávila",
    short: "St. Teresa",
    tagline: "Mystic, reformer, Doctor of the Church",
    feast: "October 15",
    lived: "March 28, 1515 – October 4, 1582, Spain",
    image: "img/puzzles/teresa.jpg",
    mascot: { kind: "nun", skin: "#ecc19c", robe: "#6b4a2b", veil: "#1d1a17", wimple: "#f6f1e6", trim: "#e9c46a", prop: "quill" },
    voice: [
      "Prayer is just friendship with God. Go visit your Friend.",
      "Let nothing disturb you, not even a long to-do list. Rosary first.",
      "God deliver us from sullen saints! Pray with a smile today.",
      "I founded seventeen convents on mule-back. You've got this.",
    ],
    story: [
      "Teresa de Ahumada was born in Ávila, Spain, one of a large family. At seven she and her brother Rodrigo ran away from home hoping to be martyred by the Moors. An uncle found them on the road and brought them back. When her mother died, Teresa, about fourteen, knelt before an image of Mary and asked her to be her mother.",
      "As a teenager she loved romance novels, nice clothes, and good company. At twenty she entered the Carmelite convent of the Incarnation in Ávila, a large, comfortable community with plenty of visitors. She soon became seriously ill. In 1539 she lay in a coma for days, and her grave was dug before she woke up.",
      "For almost twenty years her prayer life was lukewarm. Around 1554, praying before an image of the wounded Christ, she was overwhelmed with sorrow and love, and her life changed. She began to experience deep mystical prayer, including the \"transverberation\": a vision of an angel piercing her heart with a golden spear, leaving her on fire with the love of God.",
      "She decided Carmelites should return to a simpler, poorer, more prayerful life. Despite fierce opposition she founded the convent of St. Joseph in Ávila in 1562, and went on to found seventeen convents of \"Discalced\" (barefoot) Carmelites across Spain, travelling by cart and mule. With St. John of the Cross she reformed the friars as well.",
      "She wrote classics of prayer that are still read everywhere: her autobiography, The Way of Perfection, and The Interior Castle. She died at Alba de Tormes in 1582. In 1970 she became the first woman named a Doctor of the Church.",
    ],
    miracles: [
      { title: "Back from the grave (1539)", text: "After days in a coma, her family thought she was dead and the nuns had dug her grave. She woke up, partly paralyzed. She later credited her recovery to St. Joseph, and became his great promoter." },
      { title: "The transverberation", text: "She described an angel with a long golden spear tipped with fire piercing her heart. Bernini's sculpture \"The Ecstasy of St. Teresa\" in Rome shows the scene. Her heart, kept at Alba de Tormes, is said to bear a wound." },
      { title: "Raising her nephew", legend: true, text: "When a wall collapsed on her little nephew Gonzalo and he was carried to her apparently dead, Teresa took him in her arms and prayed, and he revived." },
      { title: "Levitation", text: "Several sisters testified that she was lifted from the ground in prayer. She found it embarrassing and asked the nuns to hold her down." },
      { title: "Her incorrupt body", text: "When her tomb was opened months after her death, her body was found intact and fragrant. Her relics are at Alba de Tormes." },
    ],
    patronage: ["People with headaches", "People who are sick", "Chess players", "Lace makers", "People ridiculed for their piety", "Religious sisters", "Spain (co-patron)"],
    facts: [
      "She died on the night of October 4, 1582, and was buried on October 15, the next day. That year Spain switched to the Gregorian calendar and skipped ten days, so her feast is October 15.",
      "She was canonized in 1622 alongside St. Ignatius of Loyola, St. Francis Xavier, St. Philip Neri, and St. Isidore the Farmer.",
      "She was famous for her humor. Thrown from a cart into a muddy stream, she is said to have told God, \"If this is how You treat Your friends, no wonder You have so few!\"",
      "Her book The Interior Castle describes the soul as a castle made of a single diamond, with seven sets of rooms leading inward to God at the center.",
      "She is a patron of chess players because she used chess as an image for prayer in The Way of Perfection, talking about \"checkmating\" the King with humility.",
      "She was declared a Doctor of the Church on September 27, 1970, a week before St. Catherine of Siena, which made her the first woman ever named one.",
      "Her grandfather was a converso, a Jewish convert to Christianity, which was dangerous to talk about in the Spain of her day.",
    ],
    quotes: [
      { text: "Let nothing disturb you, let nothing frighten you. All things are passing; God never changes. Patience obtains all things. Whoever has God lacks nothing. God alone suffices.", src: "Found in her breviary after her death (\"Nada te turbe\")" },
      { text: "Mental prayer, in my view, is nothing else than an intimate sharing between friends; it means taking time frequently to be alone with Him who we know loves us.", src: "The Book of Her Life, ch. 8" },
      { text: "God deliver us from sullen saints!", src: "Attributed to St. Teresa", attributed: true },
      { text: "If this is how You treat Your friends, no wonder You have so few!", src: "Attributed, after falling in the mud", attributed: true },
    ],
    prayer: {
      title: "St. Teresa's Bookmark (Nada te turbe)",
      source: "Written by St. Teresa, found in her breviary",
      text: "Let nothing disturb you,\nlet nothing frighten you.\nAll things are passing;\nGod never changes.\nPatience obtains all things.\nWhoever has God lacks nothing.\nGod alone suffices.",
    },
    novena: {
      title: "Novena to St. Teresa of Ávila",
      when: "Traditionally October 6–14, before her feast, or any nine days.",
      how: "Each day, pray the prayer below, then slowly pray St. Teresa's Bookmark, and end with a Glory Be.",
      composed: true,
      text: "St. Teresa, you knew what it was to be lukewarm in prayer, and you never gave up until you found God as your closest Friend. Teach me to pray, even when I am distracted or dry. Give me your courage to begin hard things and your good humor when they go wrong. Ask Jesus for me this grace: (mention your request). And help me to remember, whatever happens, that God alone suffices. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Thérèse of Lisieux
  therese: {
    name: "St. Thérèse of Lisieux",
    short: "St. Thérèse",
    tagline: "The Little Flower, Doctor of the Church",
    feast: "October 1",
    lived: "January 2, 1873 – September 30, 1897, France",
    image: "img/puzzles/therese.jpg",
    mascot: { kind: "nun", skin: "#f3d6bf", robe: "#6b4a2b", veil: "#1d1a17", wimple: "#f6f1e6", trim: "#e9c46a", prop: "roses" },
    voice: [
      "My Little Way: do small things with great love. A rosary counts!",
      "I'll let fall a shower of roses. You let fall a few Hail Marys.",
      "My big conversion happened on Christmas. Any day is a good day for yours.",
      "Even when I felt nothing in prayer, I kept showing up. Let's show up.",
    ],
    story: [
      "Thérèse Martin was the youngest of five daughters of Louis and Zélie Martin, a watchmaker and a lacemaker in Alençon, France. Her mother died of breast cancer when Thérèse was four, and the family moved to Lisieux. She was a sensitive, easily wounded child who cried at almost anything.",
      "At ten she became dangerously ill. Her sisters prayed before a statue of Mary in her room, and Thérèse saw the statue smile at her. She was cured.",
      "On Christmas Eve 1886, coming home from Midnight Mass, she overheard her tired father say he was glad this was the last year for the children's Christmas slippers by the fireplace. Normally she would have burst into tears. Instead, she found the strength to hide her hurt and go happily open her presents. She called this her \"Christmas conversion\": from then on, she said, God gave her strength.",
      "She was determined to enter the Carmelite convent at fifteen, where two of her sisters already were. When the local bishop said no, she went on pilgrimage to Rome and, against the rules, asked Pope Leo XIII himself. She entered Carmel in April 1888.",
      "In the convent she discovered her \"Little Way\": becoming holy not through great deeds but by doing small, ordinary things with great love and trusting God like a child. In 1896 she began coughing blood. She died of tuberculosis at 24, after months of physical suffering and spiritual darkness, saying, \"My God, I love You!\"",
      "Her autobiography, Story of a Soul, was printed for other convents after her death and became a worldwide phenomenon. She was canonized in 1925 and named a Doctor of the Church in 1997.",
    ],
    miracles: [
      { title: "The Smile of the Virgin (1883)", text: "At ten, gravely ill with a mysterious fever and convulsions, she saw the statue of Mary by her bed smile at her, and was instantly cured. That statue now stands over her tomb in Lisieux." },
      { title: "The shower of roses", text: "She promised to let fall a \"shower of roses\" after her death. Within a few years, thousands of letters reported healings, conversions, and favors, many with roses or the scent of roses. The Carmel of Lisieux published volumes of these accounts." },
      { title: "The cures for her canonization", text: "Healings through her intercession, including cures of tuberculosis and a stomach ulcer, were investigated and approved for her beatification in 1923 and canonization in 1925." },
      { title: "Help for missionaries and soldiers", text: "French soldiers in the First World War carried her picture into the trenches and reported her protection, and missionaries worldwide adopted her as their helper." },
    ],
    patronage: ["Missions and missionaries (with St. Francis Xavier)", "Florists and gardeners", "Pilots and aviators", "People who are sick, especially with tuberculosis", "Loss of parents", "France (co-patron, with St. Joan of Arc)", "Russia"],
    facts: [
      "Her parents, Sts. Louis and Zélie Martin, were canonized in 2015, the first married couple canonized together.",
      "All five Martin sisters who survived childhood became nuns, four of them at the Carmel of Lisieux.",
      "She never left her convent after entering it at fifteen, yet she is a patron saint of the missions. She prayed and wrote letters for two missionary priests.",
      "The Basilica of Lisieux, built in her honor, is one of the largest churches built in the 20th century and one of the most visited pilgrimage sites in France.",
      "Unusually for a saint of her time, dozens of photographs of Thérèse survive, because her sister Céline brought a camera into the convent.",
      "She wrote plays for her community and once played St. Joan of Arc, in costume. Photos of her performance survive.",
      "Story of a Soul has been translated into more than 60 languages.",
    ],
    quotes: [
      { text: "I will spend my heaven doing good on earth.", src: "Said in her last months (1897)" },
      { text: "For me, prayer is a surge of the heart; it is a simple look turned toward heaven, it is a cry of recognition and of love, embracing both trial and joy.", src: "Story of a Soul (quoted in the Catechism, 2558)" },
      { text: "My vocation is love!", src: "Story of a Soul, Manuscript B" },
      { text: "Miss no single opportunity of making some small sacrifice, here by a smiling look, there by a kindly word.", src: "Letters" },
      { text: "My God, I love You!", src: "Her last words, September 30, 1897" },
    ],
    prayer: {
      title: "The Little Flower Prayer",
      source: "Traditional",
      text: "O Little Thérèse of the Child Jesus, please pick for me a rose from the heavenly gardens and send it to me with a message of love. Ask God to grant me the favor I thee implore, and tell Him I will love Him each day more and more. Amen.",
    },
    novena: {
      title: "The Rose Novena",
      when: "Any nine days. Traditionally prayed September 22–30, before her feast.",
      how: "Each day, pray the Little Flower Prayer above, followed by five Glory Bes. Many people watch for a rose as a sign that she is praying with them.",
      composed: false,
      text: "St. Thérèse, the Little Flower, please pick me a rose from the heavenly garden and send it to me with a message of love. Ask God to grant me the favor I place in your hands: (mention your request). St. Thérèse, help me always to believe, as you did, in God's great love for me, so that I might imitate your Little Way each day. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Joseph
  joseph: {
    name: "St. Joseph",
    short: "St. Joseph",
    tagline: "Spouse of Mary, foster father of Jesus",
    feast: "March 19 (also St. Joseph the Worker, May 1)",
    lived: "1st century BC – 1st century AD, Nazareth",
    image: "img/puzzles/joseph.jpg",
    mascot: { kind: "man", skin: "#d9a57d", hair: "#4a3322", beard: true, robe: "#7a5a2e", trim: "#3f7d4e", prop: "lily" },
    voice: [
      "I never said a single word in the Gospels. I just did what God asked. Let's do this.",
      "I had a long trip and no room at the inn, and we still made it. You can manage a rosary.",
      "A carpenter's tip: build a little every day.",
      "Mary taught me to pray. She'll teach you too.",
    ],
    story: [
      "Joseph was a descendant of King David, living in Nazareth, betrothed to Mary. When he learned she was pregnant, \"being a just man and not willing publicly to expose her,\" he decided to end the engagement quietly. Then an angel spoke to him in a dream: \"Fear not to take unto thee Mary thy wife\" (Matthew 1:19–20).",
      "He took Mary into his home and traveled with her to Bethlehem for the census. There, with no room at the inn, Jesus was born. Joseph is the one who named Him Jesus, as the angel told him to, which gave Jesus a legal place in the line of David.",
      "Three more times, an angel guided him in dreams: to flee to Egypt to escape Herod's soldiers, to return after Herod died, and to settle in Nazareth rather than Judea. Every time, he got up and obeyed immediately.",
      "He worked as a tekton, a carpenter or builder, and taught Jesus his trade. People in Nazareth called Jesus \"the carpenter's son.\" The last time we see Joseph is when Jesus is twelve, searching anxiously with Mary for three days until they find Him in the Temple.",
      "Not one word of his is recorded in Scripture. Tradition holds that he died before Jesus began His public ministry, with Jesus and Mary at his side, which is why he is the patron of a happy death.",
    ],
    miracles: [
      { title: "St. Teresa's healing", text: "St. Teresa of Ávila, paralyzed after a severe illness, prayed to St. Joseph and recovered. She wrote, \"I do not remember even now that I have ever asked anything of him which he has failed to grant.\"" },
      { title: "St. Joseph's Oratory, Montreal", text: "St. André Bessette, a humble doorman with little education, sent the sick to pray to St. Joseph and rubbed them with oil from a lamp before his statue. Thousands of cures were reported. The crutches left behind are displayed at the huge basilica built from that devotion." },
      { title: "The Loretto Chapel staircase", legend: true, text: "In Santa Fe, New Mexico, sisters whose chapel had no way up to the choir loft prayed a novena to St. Joseph. A mysterious carpenter built a spiral staircase with two full turns and no central support, then left without being paid. Many believe it was St. Joseph himself." },
      { title: "St. Joseph's Day in Sicily", legend: true, text: "During a medieval famine, Sicilians prayed to St. Joseph for rain and promised a feast if he answered. The rain came. The \"St. Joseph's table\" of food shared with the poor on March 19 began as a thank-you." },
    ],
    patronage: ["The Universal Church", "Fathers", "Families", "Workers, carpenters, and craftsmen", "A happy death", "Immigrants and travelers", "Expectant mothers", "Canada, Mexico, Peru, and many other countries"],
    facts: [
      "Blessed Pius IX declared him Patron of the Universal Church on December 8, 1870.",
      "Pope Francis declared a Year of St. Joseph from December 8, 2020 to December 8, 2021, with the letter Patris Corde (\"With a Father's Heart\").",
      "Pope St. John XXIII added Joseph's name to the Roman Canon (Eucharistic Prayer I) in 1962. Pope Francis added him to the other Eucharistic Prayers in 2013.",
      "Four dreams guide Joseph in Matthew's Gospel, which reminds many readers of Joseph in the Old Testament, the dreamer who also went down to Egypt.",
      "Pope Pius XII created the feast of St. Joseph the Worker on May 1, 1955.",
      "The custom of burying a small statue of St. Joseph to help sell a house is a popular folk practice, not an official one, and the Church encourages praying to him instead.",
      "His symbols are a carpenter's tools and a lily, a sign of purity.",
    ],
    quotes: [
      { text: "Joseph her husband, being a just man, and not willing publicly to expose her, was minded to put her away privately.", src: "Matthew 1:19" },
      { text: "And Joseph rising up from sleep, did as the angel of the Lord had commanded him.", src: "Matthew 1:24" },
      { text: "I do not remember even now that I have ever asked anything of him which he has failed to grant.", src: "St. Teresa of Ávila, about St. Joseph (Life, ch. 6)" },
    ],
    prayer: {
      title: "Prayer to St. Joseph",
      source: "Pope Leo XIII, 1889 (traditionally prayed after the rosary in October)",
      text: "To you, O blessed Joseph, do we come in our tribulation, and having implored the help of your most holy Spouse, we confidently invoke your patronage also. Through that charity which bound you to the Immaculate Virgin Mother of God, and through the paternal love with which you embraced the Child Jesus, we humbly beg you graciously to regard the inheritance which Jesus Christ has purchased by His Blood, and with your power and strength to aid us in our necessities.\n\nO most watchful guardian of the Holy Family, defend the chosen children of Jesus Christ; O most loving father, ward off from us every contagion of error and corrupting influence; O our most mighty protector, be kind to us and from heaven assist us in our struggle with the power of darkness. As once you rescued the Child Jesus from deadly peril, so now protect God's Holy Church from the snares of the enemy and from all adversity. Shield, too, each one of us by your constant protection, so that, supported by your example and your aid, we may be able to live piously, to die in holiness, and to obtain eternal happiness in heaven. Amen.",
    },
    novena: {
      title: "Novena to St. Joseph",
      when: "Traditionally March 10–18, before his feast, or any nine days.",
      how: "Each day, pray the prayer below, then the Prayer to St. Joseph above, and an Our Father, Hail Mary, and Glory Be.",
      composed: true,
      text: "Good St. Joseph, you protected Mary and Jesus through danger, poverty, and exile, and you always did what God asked without delay. Protect my family as you protected yours. Give me a steady, faithful heart, the will to do my work well, and peace at the hour of my death. With confidence I ask: (mention your request). St. Joseph, terror of demons and hope of the sick, pray for us. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Joan of Arc
  joan: {
    name: "St. Joan of Arc",
    short: "St. Joan",
    tagline: "The Maid of Orléans",
    feast: "May 30",
    lived: "c. 1412 – May 30, 1431, France",
    image: "img/puzzles/joan.jpg",
    mascot: { kind: "girl", skin: "#f1cfb0", hair: "#3a2414", robe: "#9aa3ad", armor: true, trim: "#2f5aa8", prop: "banner", short: true },
    voice: [
      "I led an army at seventeen. Leading yourself to fifteen minutes of prayer is easy.",
      "Act, and God will act. Rosary first, then everything else.",
      "My banner said JHESUS MARIA. Put those names on your lips today.",
      "St. Michael spoke to me first. Saints are always happy to talk to you.",
    ],
    story: [
      "Joan was a peasant girl from Domrémy, in eastern France, during the Hundred Years' War, when the English and their Burgundian allies held much of France and the rightful heir, the Dauphin Charles, had never been crowned. She couldn't read or write.",
      "Around age thirteen she began hearing voices she identified as St. Michael, St. Catherine of Alexandria, and St. Margaret of Antioch. They told her to be good and go to church, and eventually that she must help the Dauphin drive out the English and be crowned at Reims.",
      "At seventeen she persuaded a local captain to send her to the Dauphin at Chinon. After she was examined by theologians, Charles gave her armor and let her ride with the army to relieve the siege of Orléans. In May 1429 the siege was lifted in just over a week. In July, Charles was crowned at Reims Cathedral, with Joan standing beside him holding her banner.",
      "In 1430 she was captured at Compiègne and sold to the English. She was tried at Rouen by a church court controlled by her enemies, led by Bishop Pierre Cauchon. Alone, illiterate, and nineteen, she answered the learned judges so well that her answers are still quoted.",
      "She was condemned and burned at the stake in Rouen on May 30, 1431, looking at a crucifix held up for her and calling out the name of Jesus. Twenty-five years later a new trial, ordered by the Pope, declared her innocent. She was canonized in 1920.",
    ],
    miracles: [
      { title: "Recognizing the Dauphin", text: "At Chinon, Charles hid among his courtiers to test her. Joan, who had never seen him, walked straight up to him. She then told him a secret sign known only to him and God, which convinced him." },
      { title: "The sword of Fierbois", text: "She told the men to dig behind the altar of the church of Sainte-Catherine-de-Fierbois, where they would find a sword. They found an old rusty sword marked with five crosses, exactly where she said." },
      { title: "The wind at Orléans", text: "Boats carrying supplies to Orléans could not sail upriver against the wind. Joan told the commander to wait, and the wind changed direction, allowing the boats through." },
      { title: "Foretelling events", text: "She predicted she would be wounded at Orléans, and was hit by an arrow above the breast the next day, then returned to the fight. Witnesses at her retrial testified to several such predictions." },
    ],
    patronage: ["France (co-patron)", "Soldiers", "Women in the military", "People ridiculed for their faith", "Prisoners and captives", "Martyrs", "Those who have to stand up to authority for what is right"],
    facts: [
      "She never called herself \"Joan of Arc.\" She called herself \"Jehanne la Pucelle,\" Joan the Maid.",
      "Her banner was white, with Christ holding the world, two angels, and the words \"JHESUS MARIA.\" She said she loved her banner forty times more than her sword, and carried it so she would never have to kill anyone.",
      "The full records of her trial survive, so we have her own words, transcribed by her enemies.",
      "Her retrial in 1456 declared the first trial invalid and her innocent. More than a hundred witnesses testified, including childhood friends from Domrémy.",
      "She was canonized on May 16, 1920, almost 500 years after her death.",
      "Mark Twain said his book about her, Personal Recollections of Joan of Arc, was the best thing he ever wrote.",
      "One of her voices was St. Michael the Archangel, the same Michael who is Chad's patron.",
    ],
    quotes: [
      { text: "If I am not, may God put me there; and if I am, may God so keep me.", src: "At her trial, asked whether she was in God's grace (1431)" },
      { text: "About Jesus Christ and the Church, I simply know they're just one thing, and we shouldn't complicate the matter.", src: "At her trial (1431)" },
      { text: "Act, and God will act.", src: "Attributed to St. Joan", attributed: true },
      { text: "I am not afraid; I was born to do this.", src: "Attributed to St. Joan", attributed: true },
    ],
    prayer: {
      title: "Prayer to St. Joan of Arc",
      composed: true,
      text: "St. Joan, you were young, poor, and unable to read, yet you listened when God called you and obeyed with courage. You kept your faith when you were alone, mocked, and betrayed. Help me to hear God's voice and act on it without fear. Make me brave to stand up for what is right, loyal to Christ and His Church, and calm in the face of injustice. Jesus, Mary! Amen.",
    },
    novena: {
      title: "Novena to St. Joan of Arc",
      when: "Traditionally May 21–29, before her feast, or any nine days.",
      how: "Each day, pray the prayer below, then an Our Father, a Hail Mary, and a Glory Be.",
      composed: true,
      text: "St. Joan of Arc, you trusted the voices of heaven and went where God sent you, even into battle and into the fire. Pray for me in my struggles, and for all who are treated unjustly or must stand alone for the truth. I ask your help with this intention: (mention your request). Win for me a heart that is brave, pure, and faithful to the end. St. Joan, pray for us. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Cecilia
  cecilia: {
    name: "St. Cecilia",
    short: "St. Cecilia",
    tagline: "Virgin martyr of Rome, patron of music",
    feast: "November 22",
    lived: "3rd century (traditionally c. 200 – c. 230), Rome",
    image: "img/puzzles/cecilia.jpg",
    mascot: { kind: "girl", skin: "#f3d2b3", hair: "#8a4a24", robe: "#2f7a6b", trim: "#e9c46a", prop: "violin", crown: true },
    voice: [
      "While the music played, I sang to God in my heart. Let's sing Him fifty Hail Marys.",
      "My guardian angel crowned me with roses. Let's give Our Lady a crown of roses too. That's what \"rosary\" means!",
      "Patron of musicians here. The rosary has a rhythm. Find it and let it carry you.",
      "Arise, soldier of Christ! Put on the armour of light. And maybe some slippers.",
    ],
    story: [
      "Cecilia is one of the most beloved martyrs of the early Roman Church, though most of what we know comes from her Acts, a story written down in the 5th century that mixes history with legend. What is certain is that a Roman martyr named Cecilia was honored very early, that a church was built on the site of her house in the Trastevere neighborhood, and that she was buried in the Catacomb of St. Callixtus near the tombs of the popes.",
      "According to her Acts, Cecilia was a young Christian noblewoman who had secretly promised her life to God. Her parents arranged her marriage to a pagan nobleman named Valerian. At the wedding, as the musicians played, she \"sang in her heart to the Lord alone,\" praying that she would stay pure. This line is why she became the patron of music.",
      "On their wedding night she told Valerian that an angel of God watched over her and would protect her. He said he would believe if he could see the angel. She sent him to Pope Urban, who was hiding in the catacombs, and Valerian was baptized. When he returned, he found an angel beside Cecilia, holding two crowns of roses and lilies, which the angel placed on their heads.",
      "Valerian's brother Tiburtius was converted too. The two brothers spent their days burying the bodies of martyrs, which was forbidden, until they were arrested and executed. Cecilia buried them, and was arrested in turn.",
      "She was condemned to be suffocated in the steam bath of her own house, but after a day and a night in the heat she was unharmed. A soldier was sent to behead her. Roman law allowed only three blows, and after three strokes she was still alive. She lived for three more days, encouraging the Christians who came to her, giving everything she owned to the poor, and asking that her house be made into a church.",
      "She is named in the Roman Canon (Eucharistic Prayer I) with the other great early women martyrs: Felicity, Perpetua, Agatha, Lucy, Agnes, and Anastasia. Her name has been said at Mass for some 1,500 years.",
    ],
    miracles: [
      { title: "The angel and the crowns", legend: true, text: "After his baptism, Valerian came home to find an angel standing beside Cecilia with two crowns, one of roses and one of lilies, which he set on their heads. He promised Valerian any request, and Valerian asked for his brother's conversion, which happened soon after." },
      { title: "Unharmed in the bath", legend: true, text: "Condemned to die by suffocation in the superheated bathroom (the caldarium) of her house, she stayed there a day and a night and came out without even breaking a sweat, according to her Acts." },
      { title: "Three days after three blows", legend: true, text: "The executioner struck her neck three times but could not take her life. She lived three more days, long enough to give her goods to the poor and give her house to the Church, as she had asked." },
      { title: "Pope Paschal's vision (821)", legend: true, text: "Pope St. Paschal I wanted to move her relics into the city but could not find her grave. He said Cecilia appeared to him in a dream and told him where she lay. He found her in the Catacomb of St. Callixtus, wrapped in a gold-embroidered robe, and moved her to her church in Trastevere." },
      { title: "Found incorrupt (1599)", text: "During repairs to her church, Cardinal Paolo Sfondrato opened her tomb and reported that her body was intact, lying on its side with her face turned down. The sculptor Stefano Maderno, who said he saw her, carved the famous statue of her lying exactly that way. It is still under the altar of Santa Cecilia in Trastevere." },
    ],
    patronage: ["Musicians, singers, and composers", "Church music and choirs", "Organ builders and instrument makers", "Poets", "The deaf (she 'heard' God's music in her heart)", "Rome"],
    facts: [
      "Her feast is November 22, and many choirs and orchestras hold concerts on or near that day.",
      "Stefano Maderno's statue shows her lying as she was found in 1599. Look closely at her hands: three fingers are extended on one and one finger on the other, a silent profession of faith in the Trinity and in one God.",
      "Her church in Rome, Santa Cecilia in Trastevere, is built over the remains of a Roman house. Visitors can go down and see the excavations, including the old bath area.",
      "One of the world's oldest musical institutions, the Accademia Nazionale di Santa Cecilia in Rome (founded 1585), is named after her.",
      "Purcell (1692) and Handel (1739) both wrote famous odes for St. Cecilia's Day, and Benjamin Britten, who was born on her feast day, wrote a Hymn to St. Cecilia.",
      "The 19th-century Cecilian Movement, which revived Gregorian chant and sacred polyphony in Catholic churches, took her name.",
      "She is often painted with an organ, a violin, or a harp, and with a crown of roses, from the story of the angel.",
      "The word \"rosary\" comes from the Latin rosarium, a rose garden or crown of roses. Cecilia's crown of roses makes her a fitting rosary patron.",
    ],
    quotes: [
      { text: "While the instruments played, Cecilia sang in her heart to the Lord alone: \"May my heart and my body be kept spotless, that I may not be put to shame.\"", src: "Antiphon from the Divine Office for her feast (Cantantibus organis)" },
      { text: "Arise, soldiers of Christ, cast away the works of darkness and put on the armour of light.", src: "Her words to Valerian and Tiburtius, from her Acts", attributed: true },
      { text: "I have an angel who loves me, who guards my body with great care.", src: "Her words to Valerian on their wedding night, from her Acts", attributed: true },
    ],
    prayer: {
      title: "Prayer to St. Cecilia",
      composed: true,
      text: "St. Cecilia, while the music played at your wedding, you sang in your heart to God alone. Teach me to keep God at the center of my heart in the middle of noise, busyness, and celebration. You trusted your guardian angel and led others to Christ by your courage and gentleness. Pray for all musicians and singers, and for everyone who leads us in praising God. Help me to make my whole life a song of praise. Amen.",
    },
    novena: {
      title: "Novena to St. Cecilia",
      when: "Traditionally November 13–21, before her feast, or any nine days.",
      how: "Each day, pray the prayer below, then an Our Father, a Hail Mary, and a Glory Be. Many people also listen to or sing a hymn each day.",
      composed: true,
      text: "Glorious St. Cecilia, you gave your heart to God from your youth and kept faith through every danger, even unto death. Your angel crowned you with roses, and the Church still sings your praise. I come to you with confidence and ask you to bring my request before the Lord: (mention your request). Obtain for me a pure heart, a brave faith, and a voice that praises God in good times and bad. St. Cecilia, pray for us. Amen.",
    },
  },

  // ─────────────────────────────────────────────── St. Christina of Bolsena
  christina: {
    name: "St. Christina of Bolsena",
    short: "St. Christina",
    tagline: "Young martyr who could not be drowned",
    feast: "July 24",
    lived: "3rd century, Bolsena, Italy (Eastern Christians remember her as Christina of Tyre)",
    image: "img/puzzles/christina.jpg",
    mascot: { kind: "girl", skin: "#f3d2b3", hair: "#d9a441", robe: "#3d7fc4", trim: "#e9c46a", prop: "arrows", pet: "millstone" },
    voice: [
      "They tied a millstone to me and threw me in a lake. I floated. You can definitely get through five decades.",
      "My father locked me in a tower full of idols. I prayed anyway. Nothing can lock out prayer.",
      "Every Hail Mary is a little act of courage. Let's be brave together.",
      "The miracle of Bolsena happened at my church: Jesus really present in the Eucharist. Bring Him your rosary today.",
    ],
    story: [
      "Christina is one of the early virgin martyrs, honored since ancient times. Most of her story comes from legend, but her cult is very old: the catacombs of Santa Cristina in Bolsena, Italy, date from the 4th century, and a basilica stands over her tomb. Eastern Christians honor her as the Great Martyr Christina of Tyre.",
      "According to tradition, she was the daughter of Urbanus, a wealthy pagan magistrate. To keep her away from Christians, her father shut her in a tower with gold and silver statues of the pagan gods, wanting her to serve as their priestess. Instead she came to believe in Christ, and was secretly taught and baptized.",
      "One day she smashed her father's gold and silver idols and gave the pieces to the poor. Her furious father had her beaten and imprisoned, and when that did not change her mind, he had her thrown into Lake Bolsena with a heavy millstone tied around her neck.",
      "The millstone did not sink. Tradition says angels held her up and she floated back to shore, standing on the stone. Her father died soon after. The judges who followed him tried again and again: a fiery furnace, from which she walked out unharmed after five days; poisonous snakes, which would not bite her; and even cutting out her tongue, after which she still spoke clearly.",
      "Finally she was shot with arrows and died, still very young. The arrows and the millstone became her symbols in art.",
      "Her shrine at Bolsena later became famous for another reason. In 1263, a priest saying Mass over her tomb saw the Host bleed onto the altar cloth. Pope Urban IV, nearby in Orvieto, had the cloth brought to him, and the next year he extended the feast of Corpus Christi to the whole Church.",
    ],
    miracles: [
      { title: "The floating millstone", legend: true, text: "Thrown into Lake Bolsena tied to a millstone, she floated instead of sinking, held up by angels, and came ashore standing on the stone. A stone said to bear her footprints is kept at the Basilica of Santa Cristina in Bolsena, in the \"Altar of the Footprints.\"" },
      { title: "Unharmed in the furnace", legend: true, text: "Like the three young men in the Book of Daniel, she was shut in a burning furnace and walked out unharmed after five days, singing God's praises." },
      { title: "The snakes that would not bite", legend: true, text: "Venomous snakes were set on her. Instead of biting her, they curled at her feet." },
      { title: "Speaking without a tongue", legend: true, text: "When her tongue was cut out to silence her, she kept on speaking and praising God." },
      { title: "The Eucharistic Miracle of Bolsena (1263)", text: "A priest from Bohemia, Peter of Prague, who struggled to believe that Jesus is truly present in the Eucharist, was celebrating Mass at St. Christina's tomb. At the consecration, the Host began to bleed onto the corporal (altar cloth). The cloth is still kept in Orvieto Cathedral, and Raphael painted the scene in the Vatican (\"The Mass at Bolsena\")." },
    ],
    patronage: ["Millers (from her millstone)", "Archers", "Swimmers and people on the water", "Bolsena, Italy", "Palermo, Sicily (one of its historic patronesses)", "Young people standing firm in their faith"],
    facts: [
      "Her feast is July 24. Every year Bolsena celebrates with the \"Misteri di Santa Cristina,\" living tableaux of the scenes of her martyrdom staged in the town's squares.",
      "The Eucharistic Miracle at her church in 1263 is linked to the feast of Corpus Christi, which Pope Urban IV extended to the whole Church in 1264.",
      "St. Thomas Aquinas wrote the hymns for the new feast of Corpus Christi, including \"Tantum Ergo\" and \"Panis Angelicus,\" still sung at Benediction today.",
      "Raphael's fresco \"The Mass at Bolsena\" (1512) is in the Stanza di Eliodoro in the Vatican Museums.",
      "The catacombs under her basilica are among the few catacombs outside Rome, and they date to the 4th century.",
      "Her relics were taken to Palermo in the 12th century, and she was one of the city's four patronesses before St. Rosalia.",
      "In Eastern Orthodox and Eastern Catholic churches she is called a \"Great Martyr,\" a title given to only a handful of saints.",
      "The name Christina means \"follower of Christ.\"",
    ],
    quotes: [
      { text: "I am a Christian, and I will not offer sacrifice to idols that cannot see, hear, or move.", src: "Her answer to her father, from her legend", attributed: true },
      { text: "When thou shalt pass through the waters, I will be with thee, and the rivers shall not cover thee: when thou shalt walk in the fire, thou shalt not be burned.", src: "Isaiah 43:2, a verse often linked with her story" },
      { text: "Is it not you yourself who called me Christina? I bear the name of Christ.", src: "From her legend", attributed: true },
    ],
    prayer: {
      title: "Prayer to St. Christina",
      composed: true,
      text: "St. Christina, you were young when you chose Christ over everything your father offered you, and nothing could make you deny Him: not prison, not water, not fire. Pray for me and for all young people, that we may be brave about our faith, generous to the poor, and faithful when it is hard. Through your intercession, may I love Jesus truly present in the Eucharist, as He showed Himself at your shrine. Amen.",
    },
    novena: {
      title: "Novena to St. Christina",
      when: "Traditionally July 15–23, before her feast, or any nine days.",
      how: "Each day, pray the prayer below, then an Our Father, a Hail Mary, and a Glory Be.",
      composed: true,
      text: "Glorious St. Christina, God protected you in the deep water and in the fire, and gave you the strength to stay faithful to the end. I come to you with confidence and ask you to bring my need before the Lord: (mention your request). Help me also to stay steady when I am pressured to give up what is right, and to treasure Jesus in the Holy Eucharist. St. Christina, pray for us. Amen.",
    },
  },

  // ─────────────────────────────────────────────── Guardian Angel (default)
  angel: {
    name: "Your Guardian Angel",
    short: "Guardian Angel",
    tagline: "Your mascot until you choose a patron saint",
    feast: "October 2",
    lived: "With you since the day you were born",
    image: "img/puzzles/angel.jpg",
    mascot: { kind: "angel", skin: "#f6dcc4", hair: "#e3b34a", robe: "#f4efe6", trim: "#e9c46a", wings: true, prop: "star", seasonal: true },
    voice: [
      "I've been with you since day one. Let's pray together.",
      "Fun fact: I'm assigned to you full-time. No days off. Let's not skip today either.",
      "Pick a patron saint in your profile and I'll introduce you!",
      "Gabriel gets all the attention at Christmas. I'm just happy you're here.",
    ],
    story: [
      "The Church teaches that every person has a guardian angel, given by God to watch over them, from the beginning of life until death. Jesus said: \"See that you despise not one of these little ones: for I say to you, that their angels in heaven always see the face of my Father who is in heaven\" (Matthew 18:10).",
      "The Catechism says, \"From its beginning until death, human life is surrounded by their watchful care and intercession. Beside each believer stands an angel as protector and shepherd leading him to life\" (CCC 336).",
      "Angels show up all through Scripture: protecting Hagar, Lot, Tobias, Daniel, and Peter. In Advent, the angel Gabriel announces the births of John the Baptist and Jesus, and angels sing to the shepherds at Bethlehem.",
    ],
    miracles: [
      { title: "Tobias and Raphael", text: "In the Book of Tobit, the archangel Raphael, disguised as a traveller, guides young Tobias on a long journey, protects him, and heals his father's blindness." },
      { title: "Peter freed from prison", text: "In Acts 12, an angel wakes Peter in prison, his chains fall off, and he walks out past the guards. Peter's friends, hearing he was at the door, said, \"It is his angel.\"" },
      { title: "St. Gemma's angel", text: "St. Gemma Galgani said she could see her guardian angel and talked with him every day." },
    ],
    patronage: ["Every single person, personally", "Children", "Travelers", "Police officers"],
    facts: [
      "The feast of the Guardian Angels is October 2.",
      "St. Padre Pio used to tell people, \"Send me your guardian angel\" when they needed his prayers.",
      "Angels are pure spirits. The wings in paintings show how swiftly they serve God, not what they actually look like.",
      "Pope St. John XXIII said he greeted the guardian angel of anyone he met.",
      "Pick a patron saint in your profile to get a saint mascot and their puzzle!",
    ],
    quotes: [
      { text: "For he hath given his angels charge over thee; to keep thee in all thy ways.", src: "Psalm 90:11 (Douay)" },
      { text: "Behold I will send my angel, who shall go before thee, and keep thee in thy journey.", src: "Exodus 23:20" },
    ],
    prayer: {
      title: "Angel of God",
      source: "Traditional",
      text: "Angel of God, my guardian dear,\nto whom God's love commits me here,\never this day be at my side,\nto light and guard, to rule and guide. Amen.",
    },
    novena: {
      title: "Novena to Your Guardian Angel",
      when: "Traditionally September 23 – October 1, before the feast, or any nine days.",
      how: "Each day, pray the prayer below, then the Angel of God prayer and a Glory Be.",
      composed: true,
      text: "Holy Angel, whom God has given to watch over me, thank you for your patience and your protection all my life. Help me to notice God's presence today, to avoid what would hurt my soul, and to choose what is good. I ask you to bring this intention before the face of God: (mention your request). Stay at my side until we see Him together. Amen.",
    },
  },
};

// Saints a family member can choose in the app (in this order).
export const SAINT_CHOICES = ["michael", "vitus", "gemma", "cecilia", "christina", "rafqa", "teresa", "therese", "joseph", "joan"];

export const saintOf = (id) => SAINTS[id] || SAINTS.angel;

// Daily item: alternate facts and quotes so each day is different.
// Facts first written for Advent, followed by the extra ones for the rest of the year.
export function dailyItem(saintId, dayIndex) {
  const s = saintOf(saintId), x = EXTRA[saintId] || { facts: [], quotes: [] };
  const items = [];
  const facts = [...s.facts, ...x.facts], quotes = [...s.quotes, ...x.quotes];
  const n = Math.max(facts.length, quotes.length);
  for (let i = 0; i < n; i++) {
    if (facts[i]) items.push({ type: "fact", text: facts[i] });
    if (quotes[i]) items.push({ type: "quote", ...quotes[i] });
  }
  return items[dayIndex % items.length];
}
