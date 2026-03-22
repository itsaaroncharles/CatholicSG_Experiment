import { MagisteriumMessage, Citation } from '../types';

interface QAPair {
  keywords: string[];
  question: string;
  answer: string;
  citations: Citation[];
  suggestedFollowUps: string[];
}

const qaDatabase: QAPair[] = [
  {
    keywords: ['eucharist', 'communion', 'real presence', 'transubstantiation', 'body blood', 'holy communion'],
    question: 'What do Catholics believe about the Eucharist?',
    answer:
      'The Eucharist is the source and summit of the Christian life (CCC 1324). Catholics hold the doctrine of transubstantiation: that at the moment of consecration during Mass, the bread and wine are truly, really, and substantially transformed into the Body and Blood, Soul and Divinity of Jesus Christ — even while the outward appearances (accidents) of bread and wine remain.\n\nThis is not a symbol or a memorial in the Protestant sense, but a real presence. The Council of Trent (1551) defined transubstantiation against the Reformers, affirming what the Church had always believed based on John 6:51–58 ("My flesh is real food and my blood is real drink") and the words of institution at the Last Supper.\n\nThe Eucharist is also a sacrifice — the re-presentation (not repetition) of Christ\'s once-for-all sacrifice on Calvary (CCC 1367). At every Mass, that same sacrifice is made present sacramentally across time.\n\nTo receive the Eucharist worthily, a Catholic must: (1) be in a state of grace (no unconfessed mortal sin), (2) observe the one-hour Eucharistic fast, and (3) believe in the Real Presence (CCC 1385).',
    citations: [
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1324',
        excerpt: '"The Eucharist is the source and summit of the Christian life."',
      },
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1376',
        excerpt: '"The Council of Trent summarises the Catholic faith by declaring: \'Because Christ our Redeemer said that it was truly his body that he was offering under the species of bread, it has always been the conviction of the Church of God, and this holy Council now declares again, that by the consecration of the bread and wine there takes place a change of the whole substance of the bread into the substance of the body of Christ...\'"',
      },
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1367',
        excerpt: '"The sacrifice of Christ and the sacrifice of the Eucharist are one single sacrifice."',
      },
      {
        source: 'Second Vatican Council',
        reference: 'Sacrosanctum Concilium 47',
        excerpt: '"Christ instituted the eucharistic sacrifice of his Body and Blood. This he did in order to... perpetuate the sacrifice of the cross throughout the ages."',
      },
    ],
    suggestedFollowUps: [
      'What is required to receive the Eucharist?',
      'What is the difference between a valid and invalid Eucharist?',
      'Why do Catholics genuflect before the tabernacle?',
    ],
  },
  {
    keywords: ['confession', 'reconciliation', 'penance', 'forgiveness', 'mortal sin', 'sin'],
    question: 'What is the Sacrament of Confession (Reconciliation)?',
    answer:
      'The Sacrament of Penance and Reconciliation (commonly called Confession) is one of the seven sacraments instituted by Christ. Through it, Catholics receive God\'s forgiveness for sins committed after Baptism.\n\nChrist gave the Apostles the authority to forgive sins in John 20:22-23: "Receive the Holy Spirit. Whose sins you forgive are forgiven them, and whose sins you retain are retained." This priestly ministry of absolution continues through the ordained priesthood.\n\nThe essential elements according to the Catechism (CCC 1450-1460):\n1. Contrition — genuine sorrow for sin and resolve not to sin again\n2. Confession — oral disclosure of sins to an ordained priest\n3. Satisfaction (penance) — a prayer or act given by the priest\n4. Absolution — the priest, acting in the person of Christ, pronounces forgiveness\n\nCatholics are bound to confess all mortal sins at least once a year (CCC 1457), and before receiving the Eucharist if aware of unconfessed mortal sin. Confession of venial sins is encouraged but not strictly required.\n\nThe seal of confession is absolute and inviolable — a priest may never, for any reason, reveal what was confessed to him (CCC 1467).',
    citations: [
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1422',
        excerpt: '"Those who approach the sacrament of Penance obtain pardon from God\'s mercy for the offence committed against him, and are, at the same time, reconciled with the Church."',
      },
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1456',
        excerpt: '"Confession to a priest is an essential part of the sacrament of Penance."',
      },
      {
        source: 'Code of Canon Law',
        reference: 'Canon 983 §1',
        excerpt: '"The sacramental seal is inviolable; therefore it is absolutely forbidden for a confessor to betray in any way a penitent in words or in any manner and for any reason."',
      },
    ],
    suggestedFollowUps: [
      'What is the difference between mortal and venial sin?',
      'How often should a Catholic go to Confession?',
      'Can a priest ever break the seal of confession?',
    ],
  },
  {
    keywords: ['miss mass', 'sunday mass', 'obligation', 'holy day', 'precept', 'attend mass'],
    question: 'Is it a sin to miss Mass on Sunday?',
    answer:
      'Deliberately missing Mass on Sunday (or on a holy day of obligation) without a serious reason is a grave matter — meaning it constitutes a mortal sin when done with full knowledge and deliberate consent (CCC 2181).\n\nThe Sunday Mass obligation flows from the Third Commandment (to keep holy the Sabbath) and from the Church\'s law (Code of Canon Law, Can. 1247). The Church has always taught that Sunday is the primary day of Christian worship because it is the Day of Resurrection — the "Lord\'s Day."\n\nExceptions — situations that excuse from the obligation — include:\n• Serious illness\n• Care of young children when no alternative is possible\n• Work necessity that cannot be rescheduled\n• Grave inconvenience (natural disaster, no available Mass nearby)\n\nMissing Mass without just cause and without confession before receiving Communion would mean receiving Communion unworthily (CCC 1385), which St. Paul calls "eating and drinking judgment on oneself" (1 Cor 11:29).\n\nThe Church\'s intent is not legalistic rigour but to protect the Catholic from drifting from the source and summit of the faith. The Eucharist is not optional nourishment — it is the food of eternal life.',
    citations: [
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 2181',
        excerpt: '"The Sunday Eucharist is the foundation and confirmation of all Christian practice. For this reason the faithful are obliged to participate in the Eucharist on days of obligation, unless excused for a serious reason..."',
      },
      {
        source: 'Code of Canon Law',
        reference: 'Canon 1247',
        excerpt: '"On Sundays and other holy days of obligation, the faithful are obliged to participate in the Mass."',
      },
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 2182',
        excerpt: '"Participation in the communal celebration of the Sunday Eucharist is a testimony of belonging and of being faithful to Christ and to his Church."',
      },
    ],
    suggestedFollowUps: [
      'What are the holy days of obligation in Singapore?',
      'What happens if I receive Communion with an unconfessed mortal sin?',
      'What does the Church teach about Sunday as the Lord\'s Day?',
    ],
  },
  {
    keywords: ['suffering', 'why does god allow', 'pain', 'evil', 'problem of evil', 'theodicy'],
    question: 'What does the Church teach about suffering?',
    answer:
      'The question of suffering is among the most profound and difficult in all of theology. The Catechism acknowledges this honestly: "There is no aspect of the Christian message that is not in part an answer to the question of evil." (CCC 309)\n\nThe Catholic understanding rests on several truths held in tension:\n\n1. God did not create suffering. God created a good world. Suffering entered through the Fall — the original sin of humanity that disrupted the harmony of creation (CCC 400).\n\n2. God permits suffering for mysterious purpose. The Catechism quotes St. Augustine: "God judged it would be better to bring good out of evil than to permit no evil to exist" (CCC 312). This is not a comfortable answer — it is an act of trust in God\'s wisdom that exceeds our own.\n\n3. Christ entered into suffering. This is the decisive Christian response to suffering: God did not explain it from a distance — He entered it from the inside. The Incarnation and the Cross mean that no human suffering exists outside the knowledge and experience of God Himself (CCC 1521).\n\n4. Suffering can be redemptive. United to Christ\'s suffering, our own can become participation in His paschal mystery — not meaningless but medicinal, purifying, and even salvific for others (CCC 1521, Col 1:24).\n\n5. The final answer is eschatological. The ultimate resolution to human suffering is not philosophical — it is the Resurrection. All suffering will be transformed, not merely explained. "He will wipe every tear from their eyes" (Rev 21:4).',
    citations: [
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 309',
        excerpt: '"There is no aspect of the Christian message that is not in part an answer to the question of evil..."',
      },
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1521',
        excerpt: '"The sick who are united to the passion and death of Christ contribute to the good of the People of God."',
      },
      {
        source: 'Pope John Paul II',
        reference: 'Salvifici Doloris §26',
        excerpt: '"In the Cross of Christ not only is the Redemption accomplished through suffering, but also human suffering itself has been redeemed."',
      },
    ],
    suggestedFollowUps: [
      'What is the Anointing of the Sick?',
      'How should a Catholic respond to illness and death?',
      'What does the Church teach about heaven and eternal life?',
    ],
  },
  {
    keywords: ['mary', 'immaculate conception', 'assumption', 'blessed virgin', 'mother of god', 'theotokos', 'hail mary'],
    question: 'What is the role of Mary in the Catholic Church?',
    answer:
      'Mary holds a unique and irreplaceable place in Catholic faith as Theotokos (God-bearer / Mother of God), defined by the Council of Ephesus in 431 AD — not as a title that exalts Mary above what is fitting, but as a Christological truth: the one she bore is truly God.\n\nKey Marian doctrines:\n\n1. Immaculate Conception — Mary was preserved from original sin from the moment of her conception, by a unique grace in view of her Son\'s redemptive merits (CCC 491). This was defined as dogma by Pope Pius IX in 1854.\n\n2. Perpetual Virginity — Mary was a virgin before, during, and after the birth of Christ. This is the constant teaching of the tradition (CCC 499-500).\n\n3. Assumption — At the end of her earthly life, Mary was taken up body and soul into heavenly glory. Defined as dogma by Pope Pius XII in 1950 (CCC 966).\n\n4. Mediatrix and Advocate — Mary intercedes for the Church as a mother. This is not a mediation that competes with Christ\'s unique mediation — "there is one mediator... Christ Jesus" (1 Tim 2:5) — but one that participates in and flows from it (CCC 969).\n\nVeneration (not worship) of Mary is grounded in Luke 1:48: "All generations will call me blessed." Catholics do not pray to Mary as to God; they ask her intercession, as one might ask a holy person to pray for them.',
    citations: [
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 491',
        excerpt: '"The most Blessed Virgin Mary was, from the first moment of her conception, by a singular grace and privilege of almighty God and by virtue of the merits of Jesus Christ... preserved immune from all stain of original sin."',
      },
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 966',
        excerpt: '"The Immaculate Virgin, preserved free from all stain of original sin, when the course of her earthly life was finished, was taken up body and soul into heavenly glory."',
      },
      {
        source: 'Second Vatican Council',
        reference: 'Lumen Gentium 61',
        excerpt: '"In an utterly singular way she cooperated by her obedience, faith, hope and burning charity in the work of the Saviour in giving back supernatural life to souls."',
      },
    ],
    suggestedFollowUps: [
      'What is the Rosary and how do I pray it?',
      'Is it idolatry to pray in front of statues of Mary?',
      'What does "Mediatrix" mean?',
    ],
  },
  {
    keywords: ['purgatory', 'indulgence', 'pray for dead', 'souls', 'after death', 'heaven hell'],
    question: 'What does the Church teach about purgatory?',
    answer:
      'Purgatory is the state of purification that those who die in God\'s grace but still imperfectly purified undergo before entering the fullness of heaven (CCC 1030).\n\nThe doctrine rests on the conviction that "nothing unclean shall enter" heaven (Rev 21:27) and that God\'s mercy allows for purification after death. Jewish tradition already prayed for the dead (2 Macc 12:46), and the early Church Fathers (Tertullian, Origen, Augustine) all attest to the practice of prayer for the dead as ancient and apostolic.\n\nKey points:\n• Purgatory is not a second chance for those who rejected God — it is for those who die in friendship with God\n• It involves the complete cleansing of the temporal punishment due to forgiven sin, and any remaining disordered attachments\n• The Church has always prayed for the holy souls in purgatory (CCC 1032)\n• Indulgences — the remission of temporal punishment — can be applied to the souls in purgatory by the living\n\nPurgatory is not defined as a place but as a condition or process. Its duration in ordinary time is not defined by doctrine. The souls in purgatory are certain of their salvation; they are simply not yet ready for the full vision of God.',
    citations: [
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1030',
        excerpt: '"All who die in God\'s grace and friendship, but still imperfectly purified, are indeed assured of their eternal salvation; but after death they undergo purification, so as to achieve the holiness necessary to enter the joy of heaven."',
      },
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1032',
        excerpt: '"From the beginning the Church has honoured the memory of the dead and offered prayers in suffrage for them, above all the Eucharistic sacrifice, so that... they may be freed from their sins."',
      },
      {
        source: 'Council of Trent',
        reference: 'Session XXV (1563)',
        excerpt: '"There is a purgatory, and that the souls therein detained are helped by the suffrages of the faithful..."',
      },
    ],
    suggestedFollowUps: [
      'What is an indulgence?',
      'What happens at the particular judgment and final judgment?',
      'How should Catholics pray for the dead?',
    ],
  },
];

function detectTopic(question: string): QAPair | null {
  const lower = question.toLowerCase();
  for (const qa of qaDatabase) {
    if (qa.keywords.some((kw) => lower.includes(kw))) {
      return qa;
    }
  }
  return null;
}

export function getMagisteriumResponse(question: string): MagisteriumMessage {
  const match = detectTopic(question);
  if (match) {
    return {
      role: 'assistant',
      content: match.answer,
      citations: match.citations,
      suggestedFollowUps: match.suggestedFollowUps,
      timestamp: new Date(),
    };
  }
  return {
    role: 'assistant',
    content:
      'This is a good question that touches on Catholic faith and teaching. While my knowledge base covers the Catechism of the Catholic Church, papal documents, Vatican II, and diocesan guidelines, I do not have a specific answer prepared for this exact question.\n\nFor theological questions on this topic, I recommend:\n• Consulting the Catechism of the Catholic Church (available at vatican.va)\n• Speaking with a priest or qualified theologian at your parish\n• Reaching out to the Archdiocesan pastoral office\n\nPlease note: I am an AI system grounded in official Catholic teaching. I am not a substitute for a priest, spiritual director, or confessor.',
    citations: [
      {
        source: 'Catechism of the Catholic Church',
        reference: 'CCC 1',
        excerpt:
          '"God, infinitely perfect and blessed in himself, in a plan of sheer goodness freely created man to make him share in his own blessed life."',
      },
    ],
    suggestedFollowUps: [
      'What do Catholics believe about the Eucharist?',
      'What does the Church teach about prayer?',
      'What is the role of Mary in the Catholic Church?',
    ],
    timestamp: new Date(),
  };
}

export const topicBrowse = [
  { id: 'tb-01', label: 'The Sacraments', icon: '✨', colour: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'tb-02', label: 'Prayer', icon: '🙏', colour: 'bg-purple-50 text-purple-700 border-purple-200' },
  { id: 'tb-03', label: 'Moral Life', icon: '⚖️', colour: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'tb-04', label: 'Scripture', icon: '📖', colour: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'tb-05', label: 'Social Teaching', icon: '🌍', colour: 'bg-teal-50 text-teal-700 border-teal-200' },
  { id: 'tb-06', label: 'The Church', icon: '⛪', colour: 'bg-rose-50 text-rose-700 border-rose-200' },
  { id: 'tb-07', label: 'Mary & Saints', icon: '🌹', colour: 'bg-pink-50 text-pink-700 border-pink-200' },
  { id: 'tb-08', label: 'Afterlife', icon: '☀️', colour: 'bg-orange-50 text-orange-700 border-orange-200' },
];

export const suggestedQuestions = [
  'What do Catholics believe about the Eucharist?',
  'Is it a sin to miss Mass on Sunday?',
  'What does the Church teach about suffering?',
  'What is the role of Mary in the Catholic Church?',
  'What is the Sacrament of Confession?',
  'What does the Church teach about purgatory?',
];

export const initialMessage: MagisteriumMessage = {
  role: 'assistant',
  content:
    'Welcome to Magisterium AI. I am here to answer your questions about the Catholic faith — doctrine, sacraments, moral teaching, Church history, and more.\n\nAll my responses are grounded exclusively in official Catholic teaching: the Catechism of the Catholic Church, papal encyclicals, Vatican II documents, the Code of Canon Law, and Singapore Archdiocesan guidelines.\n\nEvery answer includes citations so you can read the source yourself.\n\n⚠️ I am not a substitute for a priest, spiritual director, or confessor. For pastoral care, please reach out to your parish.\n\nWhat would you like to know?',
  timestamp: new Date(),
  suggestedFollowUps: suggestedQuestions.slice(0, 3),
};
