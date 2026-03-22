import { DailyContent } from '../types';

// 22 March 2026 — Fifth Sunday of Lent, Year C
export const todayContent: DailyContent = {
  date: '22 March 2026',
  season: 'lent',
  liturgicalDay: 'Fifth Sunday of Lent',
  feastDay: 'Fifth Sunday of Lent',
  feastDescription:
    'We draw close to Holy Week. Today\'s Gospel — the woman caught in adultery — reveals the heart of Jesus: not condemnation, but mercy. "Neither do I condemn you. Go, and from now on do not sin any more." (Jn 8:11)',
  liturgicalColour: 'Violet',
  readings: [
    {
      label: 'First Reading',
      reference: 'Isaiah 43:16-21',
      text: 'Thus says the LORD,\nwho opens a way in the sea\nand a path in the mighty waters,\nwho leads out chariots and horsemen,\na powerful army,\ntill they lie prostrate together, never to rise,\nsnuffed out and quenched like a wick.\n\nRemember not the events of the past,\nthe things of long ago consider not;\nsee, I am doing something new!\nNow it springs forth, do you not perceive it?\nIn the desert I make a way,\nin the wasteland, rivers.\n\nWild beasts honour me,\njackals and ostriches,\nfor I put water in the desert\nand rivers in the wasteland\nfor my chosen people to drink,\nthe people whom I formed for myself,\nthat they might announce my praise.',
    },
    {
      label: 'Responsorial Psalm',
      reference: 'Psalm 126:1-6',
      text: 'R. The Lord has done great things for us; we are filled with joy.\n\nWhen the LORD brought back the captives of Zion,\nwe were like men dreaming.\nThen our mouth was filled with laughter,\nand our tongue with rejoicing.\n\nThen they said among the nations,\n"The LORD has done great things for them."\nThe LORD has done great things for us;\nwe are glad indeed.\n\nRestore our fortunes, O LORD,\nlike the torrents in the southern desert.\nThose that sow in tears\nshall reap rejoicing.',
    },
    {
      label: 'Second Reading',
      reference: 'Philippians 3:8-14',
      text: 'Brothers and sisters:\nI consider everything as a loss\nbecause of the supreme good of knowing Christ Jesus my Lord.\nFor his sake I have accepted the loss of all things\nand I consider them so much rubbish,\nthat I may gain Christ and be found in him,\nnot having any righteousness of my own based on the law\nbut that which comes through faith in Christ,\nthe righteousness from God,\ndepending on faith to know him\nand the power of his resurrection\nand the sharing of his sufferings\nby being conformed to his death,\nif somehow I may attain the resurrection from the dead.\n\nIt is not that I have already taken hold of it\nor have already attained perfect maturity,\nbut I continue my pursuit in hope that I may possess it,\nsince I have indeed been taken possession of by Christ Jesus.\nBrothers and sisters, I for my part\ndo not consider myself to have taken possession.\nJust one thing: forgetting what lies behind\nbut straining forward to what lies ahead,\nI continue my pursuit toward the goal,\nthe prize of God\'s upward calling, in Christ Jesus.',
    },
    {
      label: 'Gospel',
      reference: 'John 8:1-11',
      text: 'Jesus went to the Mount of Olives.\nBut early in the morning he arrived again in the temple area,\nand all the people started coming to him,\nand he sat down and taught them.\nThen the scribes and the Pharisees brought a woman\nwho had been caught in adultery\nand made her stand in the middle.\nThey said to him,\n"Teacher, this woman was caught\nin the very act of committing adultery.\nNow in the law, Moses commanded us to stone such women.\nSo what do you say?"\nThey said this to test him,\nso that they could have some charge to bring against him.\nJesus bent down and began to write on the ground with his finger.\nBut when they continued asking him,\nhe straightened up and said to them,\n"Let the one among you who is without sin\nbe the first to throw a stone at her."\nAgain he bent down and wrote on the ground.\nAnd in response, they went away one by one,\nbeginning with the elders.\nSo he was left alone with the woman before him.\nThen Jesus straightened up and said to her,\n"Woman, where are they?\nHas no one condemned you?"\nShe replied, "No one, sir."\nThen Jesus said, "Neither do I condemn you.\nGo, and from now on do not sin any more."',
    },
  ],
};

export const prayerLibrary = [
  {
    id: 'pr-01',
    title: 'The Rosary',
    category: 'Marian',
    description: 'Meditate on the mysteries of Christ\'s life through 20 decades of Hail Marys.',
    duration: '20 min',
    icon: '📿',
  },
  {
    id: 'pr-02',
    title: 'Stations of the Cross',
    category: 'Lenten',
    description: 'Walk with Christ through His Passion in 14 stations.',
    duration: '30 min',
    icon: '✝️',
  },
  {
    id: 'pr-03',
    title: 'Liturgy of the Hours',
    category: 'Daily Office',
    description: 'The official prayer of the Church — Morning Prayer, Evening Prayer, Night Prayer.',
    duration: '15 min',
    icon: '🕐',
  },
  {
    id: 'pr-04',
    title: 'Divine Mercy Chaplet',
    category: 'Devotional',
    description: 'Pray the chaplet of Divine Mercy on the rosary beads.',
    duration: '15 min',
    icon: '🙏',
  },
  {
    id: 'pr-05',
    title: 'Lectio Divina',
    category: 'Scripture',
    description: 'Sacred reading — read, reflect, respond, rest in God\'s Word.',
    duration: '20 min',
    icon: '📖',
  },
  {
    id: 'pr-06',
    title: 'Act of Contrition',
    category: 'Traditional',
    description: 'The classic Catholic prayer asking God\'s forgiveness for sins.',
    duration: '2 min',
    icon: '💧',
  },
  {
    id: 'pr-07',
    title: 'Novena to Our Lady of Perpetual Help',
    category: 'Marian',
    description: 'Nine-day devotion to Our Lady of Perpetual Help.',
    duration: '10 min',
    icon: '🌹',
  },
  {
    id: 'pr-08',
    title: 'Examen Prayer',
    category: 'Ignatian',
    description: 'End your day with St. Ignatius\' five-step daily review of your day with God.',
    duration: '10 min',
    icon: '⭐',
  },
];

export const formationPaths = [
  {
    id: 'fp-01',
    title: 'RCIA Learning Pathway',
    description: 'A structured 30-week journey into the Catholic faith for enquirers and candidates.',
    lessons: 30,
    progress: 0,
    icon: '🌱',
    tag: 'Enquirer',
    tagColor: 'bg-emerald-100 text-emerald-800',
  },
  {
    id: 'fp-02',
    title: 'The Sacraments',
    description: 'Deep dive into all seven sacraments — history, theology, and lived experience.',
    lessons: 7,
    progress: 3,
    icon: '✨',
    tag: 'Foundation',
    tagColor: 'bg-blue-100 text-blue-800',
  },
  {
    id: 'fp-03',
    title: 'Life in Christ — Moral Teaching',
    description: 'Catholic moral teaching from the Catechism (CCC Part III).',
    lessons: 12,
    progress: 0,
    icon: '⚓',
    tag: 'Moral Life',
    tagColor: 'bg-purple-100 text-purple-800',
  },
  {
    id: 'fp-04',
    title: 'Prayer — The Life of Faith',
    description: 'The Catholic tradition of prayer from the Catechism (CCC Part IV).',
    lessons: 8,
    progress: 2,
    icon: '🕊️',
    tag: 'Prayer',
    tagColor: 'bg-yellow-100 text-yellow-800',
  },
  {
    id: 'fp-05',
    title: 'Saints as Companions',
    description: 'Encounter the lives of twelve saints and how they followed Christ.',
    lessons: 12,
    progress: 4,
    icon: '🌟',
    tag: 'Hagiography',
    tagColor: 'bg-orange-100 text-orange-800',
  },
];
