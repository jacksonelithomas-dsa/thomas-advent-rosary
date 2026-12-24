// The four sets of mysteries. Each mystery: title, Scripture, the
// traditional "fruit" (the grace to ask for), and a short meditation.

export const MYSTERIES = {
  joyful: {
    name: "Joyful Mysteries",
    days: "Mondays and Saturdays (and Sundays in Advent and Christmastide)",
    color: "#e9c46a",
    about:
      "The Joyful Mysteries follow the hidden years of Jesus, from the angel's message to Mary to finding the boy Jesus in the Temple. They are the mysteries of Advent and Christmas: God coming close, quietly, to ordinary people who said yes.",
    list: [
      { title: "The Annunciation", ref: "Luke 1:26–38", fruit: "Humility",
        text: "The angel Gabriel tells Mary she will bear the Son of God, and she answers, \"Be it done to me according to thy word.\" The whole of salvation waits on one young woman's yes. Ask for the humility to say yes to what God asks of you today, even before you understand it." },
      { title: "The Visitation", ref: "Luke 1:39–56", fruit: "Love of neighbor",
        text: "Newly pregnant, Mary hurries over the hill country to help her older cousin Elizabeth. John the Baptist leaps in Elizabeth's womb, and Mary sings the Magnificat. Joy that is real goes out to serve. Who needs you to show up for them this week?" },
      { title: "The Nativity", ref: "Luke 2:1–20", fruit: "Poverty of spirit",
        text: "The Son of God is born in a stable because there was no room at the inn, and the first visitors are shepherds. God chose to arrive poor and small. Ask for a heart detached enough from comfort and things that there is room in it for Him." },
      { title: "The Presentation", ref: "Luke 2:22–38", fruit: "Obedience",
        text: "Mary and Joseph bring Jesus to the Temple as the Law required. Old Simeon takes Him in his arms and says he can now die in peace, then warns Mary that a sword will pierce her soul. Faithfulness in ordinary duties is where God meets us." },
      { title: "The Finding in the Temple", ref: "Luke 2:41–52", fruit: "Joy in finding Jesus",
        text: "After three days of searching, Mary and Joseph find twelve-year-old Jesus in the Temple, listening and asking questions. \"Did you not know that I must be about my Father's business?\" Pray for anyone who has lost track of Jesus, and for the joy of finding Him again yourself." },
    ],
  },
  sorrowful: {
    name: "Sorrowful Mysteries",
    days: "Tuesdays and Fridays",
    color: "#9b5de5",
    about:
      "The Sorrowful Mysteries walk with Jesus through His Passion, from the garden to the Cross. They show us why He came: the Child in the manger was born to give His life for us.",
    list: [
      { title: "The Agony in the Garden", ref: "Matthew 26:36–46", fruit: "Conformity to God's will",
        text: "In Gethsemane Jesus is so distressed that His sweat becomes like drops of blood, and He prays, \"Not as I will, but as thou wilt.\" His friends fall asleep. Bring Him the thing you are most afraid of, and ask for the grace to trust the Father with it." },
      { title: "The Scourging at the Pillar", ref: "Mark 15:15; John 19:1", fruit: "Purity and self-control",
        text: "Pilate has Jesus whipped, hoping the crowd will be satisfied. He bears it in silence. \"By his bruises we are healed\" (Isaiah 53:5). Ask for strength over the habits and appetites that pull you away from God." },
      { title: "The Crowning with Thorns", ref: "Matthew 27:27–31", fruit: "Moral courage",
        text: "Soldiers twist thorns into a crown, robe Jesus in purple, and mock Him as king. The real King of the universe lets Himself be laughed at. Ask for the courage to stand for what is true when it makes you look foolish." },
      { title: "The Carrying of the Cross", ref: "Luke 23:26–32", fruit: "Patience",
        text: "Jesus carries His cross toward Calvary, falling under its weight, and Simon of Cyrene is made to help. Every one of us carries something. Ask for patience with your own cross, and the eyes to notice when someone near you needs a Simon." },
      { title: "The Crucifixion", ref: "Luke 23:33–46; John 19:25–30", fruit: "Perseverance and forgiveness",
        text: "Nailed to the Cross, Jesus forgives His executioners, promises paradise to a thief, gives His mother to John, and commends His spirit to the Father. Stay a moment at the foot of the Cross with Mary. Is there someone you need to forgive?" },
    ],
  },
  glorious: {
    name: "Glorious Mysteries",
    days: "Wednesdays and Sundays (except in Advent and Christmastide)",
    color: "#f4a261",
    about:
      "The Glorious Mysteries celebrate the victory: the Resurrection, the gift of the Holy Spirit, and Mary's place in heaven. They show where the whole story is headed, and where we are headed too.",
    list: [
      { title: "The Resurrection", ref: "Matthew 28:1–10; John 20", fruit: "Faith",
        text: "On the third day the tomb is empty. Jesus is alive, and He greets Mary Magdalene by name. Death does not get the last word. Ask for a living faith that changes how you face everything, even fear and grief." },
      { title: "The Ascension", ref: "Acts 1:6–11", fruit: "Hope and desire for heaven",
        text: "Forty days after Easter, Jesus is taken up to heaven before His disciples' eyes, promising to return. Our human nature, in Him, is now with the Father. Ask for a hope that keeps heaven in view on ordinary days." },
      { title: "The Descent of the Holy Spirit", ref: "Acts 2:1–13", fruit: "Love of God and wisdom",
        text: "At Pentecost, wind and tongues of fire come upon Mary and the apostles, and frightened men become bold preachers. The same Spirit was given to you at Baptism and Confirmation. Ask Him to stir up His gifts in you." },
      { title: "The Assumption of Mary", ref: "Revelation 12:1; Psalm 45", fruit: "Devotion to Mary and a holy death",
        text: "At the end of her earthly life Mary is taken body and soul into heaven, the first to share fully in her Son's Resurrection. What God did for her, He promises to us. Ask her to stay close to you, now and at the hour of your death." },
      { title: "The Coronation of Mary", ref: "Revelation 12:1", fruit: "Trust in Mary's intercession",
        text: "Mary is crowned Queen of Heaven and Earth: \"a woman clothed with the sun… and on her head a crown of twelve stars.\" A queen mother in Israel interceded for the people with the king. Hand her your intentions with confidence." },
    ],
  },
  luminous: {
    name: "Luminous Mysteries",
    days: "Thursdays",
    color: "#48cae4",
    about:
      "The Luminous Mysteries, the Mysteries of Light, were added by Pope St. John Paul II in 2002. They cover Jesus's public ministry: moments when it shone out who He really is.",
    list: [
      { title: "The Baptism in the Jordan", ref: "Matthew 3:13–17", fruit: "Openness to the Holy Spirit",
        text: "Jesus, who has no sin, steps into the river with sinners. The heavens open, the Spirit descends like a dove, and the Father says, \"This is my beloved Son.\" At your own baptism God said the same about you. Ask to live like it." },
      { title: "The Wedding at Cana", ref: "John 2:1–11", fruit: "To Jesus through Mary",
        text: "The wine runs out at a wedding. Mary notices and tells the servants, \"Whatsoever he shall say to you, do ye.\" Jesus turns six stone jars of water into the best wine, His first sign. Bring Mary the place in your life that has run dry." },
      { title: "The Proclamation of the Kingdom", ref: "Mark 1:14–15", fruit: "Repentance and trust in God",
        text: "\"The kingdom of God is at hand: repent, and believe the gospel.\" Jesus preaches, heals, forgives sins, and eats with outcasts. Ask for a true change of heart, and bring to mind your next confession." },
      { title: "The Transfiguration", ref: "Matthew 17:1–8", fruit: "Desire for holiness",
        text: "On a mountain, Jesus's face shines like the sun before Peter, James, and John, with Moses and Elijah beside Him. The Father says, \"Hear ye him.\" Ask for the grace to listen to Him, and a glimpse of glory to carry you through hard days." },
      { title: "The Institution of the Eucharist", ref: "Luke 22:14–20", fruit: "Adoration",
        text: "At the Last Supper Jesus takes bread and wine and says, \"This is my body… this is my blood.\" The Child laid in a manger (a feeding trough) in Bethlehem, \"house of bread,\" gives Himself as food. Ask for deeper love of Him in the Mass." },
    ],
  },
};
