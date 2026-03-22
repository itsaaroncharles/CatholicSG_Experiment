import { SelahResponse } from '../types';

type Theme = 'grief' | 'anxiety' | 'anger' | 'loneliness' | 'joy' | 'forgiveness' | 'faith' | 'love' | 'suffering' | 'default';

const responses: Record<Theme, SelahResponse> = {
  grief: {
    scriptures: [
      {
        reference: 'Psalm 23:4',
        text: 'Even though I walk in the dark valley,\nI fear no evil;\nfor you are at my side\nwith your rod and your staff\nthat give me courage.',
      },
      {
        reference: 'Romans 8:38-39',
        text: 'For I am convinced that neither death, nor life, nor angels, nor principalities, nor present things, nor future things, nor powers, nor height, nor depth, nor any other creature will be able to separate us from the love of God in Christ Jesus our Lord.',
      },
      {
        reference: 'John 11:35',
        text: 'And Jesus wept.',
      },
    ],
    saintStory: {
      name: 'St. Monica',
      years: '332–387 AD',
      feastDay: '27 August',
      connection: 'A mother who grieved deeply and persevered in hope',
      story: 'Monica of Tagaste knew grief that lasted decades. Her son Augustine — brilliant, wayward, and far from God — caused her endless heartbreak. She wept so many tears over him that a bishop once told her: "It cannot be that the son of so many tears should be lost." Her grief was not passive resignation; it was faithful, persistent love.\n\nFor thirty years she prayed, fasted, and followed Augustine across Africa and Italy, never abandoning him to despair. She lived to see him not only converted but become one of the greatest saints and theologians in the history of the Church.\n\nMonica shows us that grief offered to God is not wasted — it becomes prayer, and prayer becomes miracle.',
    },
    reflection:
      'Grief is one of the most honest prayers we can offer God. When you named your loss here, something sacred happened — you brought your wound into the light of His presence, just as Jesus stood weeping outside Lazarus\'s tomb.\n\nJesus did not arrive before the grief. He arrived into it. He wept alongside Mary and the mourners, not from a distance, but within it. This is the God we believe in — not one who promises to prevent every loss, but one who promises to be present inside every darkness.\n\nYour grief is not a sign of weak faith. It is a sign that you have loved. And love like that is the very nature of God. Let yourself grieve. And let His presence hold you as you do.',
    prayer:
      'Lord Jesus,\nYou wept at the tomb of Lazarus. You know what grief feels like. Come, Lord, into this grief that I carry.\nI do not ask You to take the pain away — I ask only that You be here in it with me.\nHold me as a Father holds a weeping child. Let me feel Your nearness.\nAnd when I am ready, lead me gently — as You led Monica, as You led Mary — from mourning into morning.\nAmen.',
  },

  anxiety: {
    scriptures: [
      {
        reference: 'Matthew 6:25-27',
        text: '"Therefore I tell you, do not worry about your life, what you will eat or drink, or about your body, what you will wear. Is not life more than food and the body more than clothing? Look at the birds in the sky; they do not sow or reap, they gather nothing into barns, yet your heavenly Father feeds them. Are not you more important than they?"',
      },
      {
        reference: 'Philippians 4:6-7',
        text: 'Have no anxiety at all, but in everything, by prayer and petition, with thanksgiving, make your requests known to God. Then the peace of God that surpasses all understanding will guard your hearts and minds in Christ Jesus.',
      },
      {
        reference: 'Isaiah 41:10',
        text: 'Do not fear: I am with you;\ndo not be anxious: I am your God.\nI will strengthen you, I will help you,\nI will uphold you with my victorious right hand.',
      },
    ],
    saintStory: {
      name: 'St. Thérèse of Lisieux',
      years: '1873–1897 AD',
      feastDay: '1 October',
      connection: 'Patron of those who struggle with fear and perfectionism',
      story: 'Thérèse Martin entered Carmel at fifteen carrying what she herself described as "a crushing weight of scruples and fears." She was anxious — about her worthiness, about whether God truly loved her, about whether she was doing enough.\n\nWhat she discovered changed her life: the Little Way. She realised she could not climb the steep staircase of perfection through her own effort. Instead, she chose to be a small child, holding up her arms for Jesus to lift her.\n\n"I expect each day to find myself more imperfect," she wrote, "and this no longer frightens me." The peace Thérèse found was not the absence of anxiety — it was the decision to stop trying to earn what had already been freely given.',
    },
    reflection:
      'Anxiety tells a lie: that the future is yours to control, and that if you worry hard enough, you can prevent what you fear. It is an exhausting untruth, and it robs you of the present moment — the only place where God actually is.\n\nThérèse discovered something the mind struggles to accept: you are not responsible for managing everything. You are invited to rest in the arms of One who holds all things. Not because nothing can go wrong, but because you are not alone in it.\n\n"Cast your worries upon him," Peter writes, "because he cares for you." (1 Pet 5:7). This is not a call to passivity — it is a call to a different kind of trust. Bring exactly what worries you to Him, without trying to resolve it first. Simply lay it down.',
    prayer:
      'Father,\nYou know every fear I carry, every "what if" that keeps me awake, every scenario I rehearse without any peace.\nI offer them to You now. Not because I am finished worrying, but because I want to trust You with them.\nLet me be small — small enough to be held by You, small enough to stop managing what I cannot manage.\nTeach me the Little Way: to live one moment at a time, in Your hands, trusting Your love.\nAmen.',
  },

  anger: {
    scriptures: [
      {
        reference: 'Ephesians 4:26-27',
        text: 'Be angry but do not sin; do not let the sun set on your anger, and do not leave room for the devil.',
      },
      {
        reference: 'James 1:19-20',
        text: 'Know this, my dear brothers and sisters: everyone should be quick to hear, slow to speak, slow to wrath, for the wrath of a man does not accomplish the righteousness of God.',
      },
      {
        reference: 'Matthew 5:22-24',
        text: '"But I say to you, whoever is angry with his brother will be liable to judgment... if you bring your gift to the altar, and there recall that your brother has anything against you, leave your gift there at the altar, go first and be reconciled with your brother, and then come and offer your gift."',
      },
    ],
    saintStory: {
      name: 'St. Francis de Sales',
      years: '1567–1622 AD',
      feastDay: '24 January',
      connection: 'Patron of those who struggle with anger and harshness',
      story: 'Francis de Sales was not born gentle. As a young man he had a fierce temper — and he knew it. What changed him was a deliberate, years-long practice of watching himself and choosing differently, moment by moment.\n\n"Nothing is so strong as gentleness," he wrote, "nothing so gentle as real strength." He trained himself, noticing each rising irritation and choosing what he called "the way of the heart" — not suppressing anger but redirecting its energy toward compassion and truth.\n\nHe once said he prayed twenty years to conquer his temper. He stands as proof that the transformation is possible — slowly, humbly, and with God\'s grace.',
    },
    reflection:
      'Anger is not always sin. Jesus showed righteous anger in the Temple. The Psalms are full of holy rage — against injustice, against betrayal, against loss. Your anger may be telling you something true: that something violated what was right, or that someone you love was hurt.\n\nThe invitation is not to suppress the feeling but to examine it. What is underneath the anger? Often, beneath anger we find fear, grief, or wounded love.\n\nBring it honestly before God. He can handle your anger. And as you lay it before Him, He may reveal what lies beneath it — and begin to heal that too.',
    prayer:
      'Lord,\nI bring You this anger. I do not want to hide it from You.\nSearch me and show me what is underneath: the wound, the fear, the love that was hurt.\nHelp me not to wound others from this place, but also not to swallow it alone.\nGive me the heart of Francis — slowly, gently, transformed by Your grace — until my anger becomes justice, and my strength becomes gentleness.\nAmen.',
  },

  loneliness: {
    scriptures: [
      {
        reference: 'John 14:18',
        text: '"I will not leave you orphans; I will come to you."',
      },
      {
        reference: 'Matthew 28:20',
        text: '"And behold, I am with you always, until the end of the age."',
      },
      {
        reference: 'Psalm 139:1-3',
        text: 'LORD, you have probed me, you know me:\nyou know when I sit and stand;\nyou understand my thoughts from afar.\nMy travels and my rest you mark;\nwith all my ways you are familiar.',
      },
    ],
    saintStory: {
      name: 'St. John Vianney',
      years: '1786–1859 AD',
      feastDay: '4 August',
      connection: 'Patron of all who feel unseen and misunderstood',
      story: 'John Marie Vianney was sent to Ars — a tiny, forgotten village — and mocked by the Church hierarchy who thought him too simple for significant ministry. He spent years in obscurity, often alone, feeling deeply inadequate.\n\nBut within that solitude, John Vianney found the cure for loneliness: the Presence of God in the Blessed Sacrament. He would spend hours before the tabernacle, and when asked what he was doing, replied: "He looks at me, and I look at Him."\n\nEventually thousands came to Ars from across France to confess to him. The man the Church overlooked became the patron of priests, beloved by all. His secret: he was never truly alone, because he had learned to live in God\'s company.',
    },
    reflection:
      'The deepest loneliness is not the absence of people — it is the feeling of being unseen, ununderstood, unknown. You can be in a crowd and feel utterly alone.\n\nThe Psalmist knew this. "You have probed me, you know me." This is the audacious, consoling claim of the Psalms: that the God of the universe knows your inward thoughts, your routings, your resting.\n\nYou are not unnoticed. You are not too small to be known. There is a Presence who has never stopped attending to you — before you were born, through every chapter of your life, and in this very moment. Let that Presence in.',
    prayer:
      'Lord,\nIn this loneliness I come to You.\nI don\'t need You to explain it or fix it immediately.\nI just ask You to be here — closer than my thoughts, closer than my own breathing.\nLet me know, in some small way, that I am not invisible to You.\nTeach me what John Vianney knew: that in Your presence, I am never truly alone.\nAmen.',
  },

  joy: {
    scriptures: [
      {
        reference: 'Philippians 4:4',
        text: 'Rejoice in the Lord always. I shall say it again: rejoice!',
      },
      {
        reference: 'John 15:11',
        text: '"I have told you this so that my joy may be in you and your joy may be complete."',
      },
      {
        reference: 'Psalm 118:24',
        text: 'This is the day the LORD has made;\nlet us rejoice in it and be glad.',
      },
    ],
    saintStory: {
      name: 'St. Philip Neri',
      years: '1515–1595 AD',
      feastDay: '26 May',
      connection: 'Patron of joy and laughter, the "Apostle of Joy"',
      story: 'Philip Neri was perhaps the happiest man in sixteenth-century Rome. He danced. He told jokes. He once received visitors while holding a cat perched on his head. He laughed during Mass — not from irreverence, but from the sheer joy of God\'s presence.\n\nHe said: "A joyful heart is more easily made perfect than a downcast one." And beneath every joke lay profound holiness — he prayed for hours each night and was known for extraordinary mystical experiences.\n\nPhilip teaches us that joy is not trivial. It is one of the fruits of the Holy Spirit, and it can be an act of witness — proof that the Gospel is good news, not merely obligation.',
    },
    reflection:
      'Gratitude and joy are forms of prayer. When you notice beauty, goodness, blessing — and pause to name it — you are participating in something theologically profound. You are acknowledging that the gift came from somewhere, and that somewhere is Someone.\n\nJoy does not require the absence of difficulty. Paul wrote "Rejoice always" from a prison cell. The joy Paul speaks of is not an emotion contingent on circumstances — it is a settled orientation of the heart toward the goodness of God.\n\nToday, let your joy be an act of worship. Let it be contagious. Let it be the kind that makes people wonder what you know that they don\'t.',
    prayer:
      'Lord of all good things,\nThank You. For this day, for this life, for the grace that threads through even the ordinary moments.\nLet my joy be Your joy reflected back — a small echo of the gladness at the heart of the Trinity.\nMake me someone who carries light. Like Philip, let me give others reason to smile, reason to hope.\nAnd when joy is dim, remind me: this is the day You have made. It is enough.\nAmen.',
  },

  forgiveness: {
    scriptures: [
      {
        reference: 'Luke 15:20',
        text: 'So he got up and went back to his father. While he was still a long way off, his father caught sight of him, and was filled with compassion. He ran to his son, embraced him and kissed him.',
      },
      {
        reference: 'Matthew 6:14-15',
        text: '"If you forgive others their transgressions, your heavenly Father will forgive you. But if you do not forgive others, neither will your Father forgive your transgressions."',
      },
      {
        reference: '1 John 1:9',
        text: 'If we acknowledge our sins, he is faithful and just and will forgive our sins and cleanse us from every wrongdoing.',
      },
    ],
    saintStory: {
      name: 'St. Maria Goretti',
      years: '1890–1902 AD',
      feastDay: '6 July',
      connection: 'Patron of forgiveness and mercy towards those who have wronged us',
      story: 'Maria Goretti was twelve years old when she was fatally stabbed by Alessandro Serenelli, who attacked her when she refused his advances. On her deathbed, she said she forgave him completely and hoped to meet him in heaven.\n\nAlessandro spent 27 years in prison, hardened and unrepentant, until he had a dream in which Maria appeared, smiling and giving him white lilies. He woke a changed man, confessed to a priest, and begged forgiveness of Maria\'s mother, who told him: "If Maria has forgiven you, who am I not to forgive?"\n\nAt Maria\'s canonisation in 1950, Alessandro stood in the crowd — living witness that forgiveness can reach across hatred, years, and death itself.',
    },
    reflection:
      'Forgiveness is one of the most mysterious and difficult things the Christian life asks of us. It is also one of its most transforming gifts.\n\nForgiving is not forgetting, excusing, or pretending the harm did not happen. It is releasing the other person from the claim our injury has made on them — not because they deserve it, but because we have been forgiven a debt we could never repay.\n\nJesus did not say forgiveness is easy. He demonstrated it from a cross. "Father, forgive them." And He asks us to live inside that same mystery — extending what we ourselves have received.\n\nIf forgiveness feels impossible right now, begin with the prayer for willingness: "Lord, I am not ready to forgive. But I am willing to become willing."',
    prayer:
      'Father of all mercies,\nYou have forgiven me more than I can hold in my mind.\nI bring to You the person, the wound, the wrong that I carry.\nI cannot do this alone. I am not ready. But I offer You my willingness.\nChange my heart the way You changed Alessandro\'s heart.\nLet forgiveness come — not through my effort, but through Your grace working in me.\nAnd let me receive, once again, the forgiveness You have never stopped offering me.\nAmen.',
  },

  faith: {
    scriptures: [
      {
        reference: 'Hebrews 11:1',
        text: 'Faith is the realisation of what is hoped for and evidence of things not seen.',
      },
      {
        reference: 'Mark 9:24',
        text: 'The father of the boy cried out: "I do believe; help my unbelief!"',
      },
      {
        reference: 'Proverbs 3:5-6',
        text: 'Trust in the LORD with all your heart,\non your own intelligence do not rely;\nIn all your ways be mindful of him,\nand he will make straight your paths.',
      },
    ],
    saintStory: {
      name: 'St. Thomas the Apostle',
      years: '1st century AD',
      feastDay: '3 July',
      connection: 'Patron of those who doubt and seek honest faith',
      story: 'Thomas was not in the room when Jesus appeared to the other disciples after the Resurrection. When they told him, he refused to believe without seeing the wounds himself. "Unless I see the mark of the nails in his hands and put my finger into the nail marks..."\n\nA week later, Jesus came back — and this time Thomas was there. Jesus did not rebuke him. He showed him the wounds and said, simply: "Do not be unbelieving, but believe." Thomas fell to his knees: "My Lord and my God."\n\nThomas is the patron of the honest doubter — not the casual sceptic, but the person who is wrestling seriously with faith. His doubt was the soil from which the most complete profession of faith in all the Gospels grew.',
    },
    reflection:
      'Doubt is not the opposite of faith. Certainty is not required for faith. Faith, the Letter to the Hebrews tells us, is "evidence of things not seen" — which means, by definition, that sight and certainty are not available.\n\nWhat is available is trust. The trust of a child who, without fully understanding, reaches for the father\'s hand.\n\nIf you are struggling with faith right now — whether belief in God, or belief that God cares about you specifically — you are in good company. The saints doubted. The apostles doubted. Even John the Baptist, from prison, sent messengers to ask: "Are you the one who is to come, or should we look for another?"\n\nBring your honest doubt to God. He will not be offended. He may be waiting for exactly this prayer.',
    prayer:
      'Lord,\nI believe — help my unbelief.\nI offer You my honest doubt along with my honest desire to trust.\nI cannot manufacture certainty. I can only choose, again today, to lean toward You.\nLet me be like Thomas — not content with second-hand faith, but willing to stay close enough that You can show me Your wounds.\nAnd let that be enough.\nAmen.',
  },

  love: {
    scriptures: [
      {
        reference: '1 Corinthians 13:4-7',
        text: 'Love is patient, love is kind. It is not jealous, is not pompous, it is not inflated, it is not rude, it does not seek its own interests, it is not quick-tempered, it does not brood over injury, it does not rejoice over wrongdoing but rejoices with the truth. It bears all things, believes all things, hopes all things, endures all things.',
      },
      {
        reference: 'John 15:12',
        text: '"This is my commandment: love one another as I love you."',
      },
      {
        reference: 'Romans 8:35, 37',
        text: 'What will separate us from the love of Christ? Will anguish, or distress, or persecution, or famine, or nakedness, or peril, or the sword?... No, in all these things we conquer overwhelmingly through him who loved us.',
      },
    ],
    saintStory: {
      name: 'St. Elizabeth of Hungary',
      years: '1207–1231 AD',
      feastDay: '17 November',
      connection: 'Patron of those learning to love others sacrificially',
      story: 'Elizabeth was a princess who became a legend. She had every privilege — royal court, power, beauty — and she gave it all away. As a young mother, she used her own wardrobe as blankets for the sick. She turned her own palace into a hospital after her husband\'s death on Crusade.\n\nHer charity was not strategic or controlled — it was the overflow of a heart on fire with love for Christ. She said she saw Christ in each poor person she served. This was not sentiment; it was theology lived at full intensity.\n\nShe died at twenty-four, worn out by love. But in those twenty-four years, she had become one of the most luminous witnesses in the history of the Church.',
    },
    reflection:
      'To love as God loves is the central invitation of the Christian life — and the most demanding one. Paul\'s description in 1 Corinthians 13 is not a greeting card sentiment. It is a description of something cruciform: love that does not insist on its own way, that does not keep score, that endures.\n\nThe good news is that this kind of love is not something we produce from within ourselves alone. It flows from the Source. "We love because he first loved us." (1 Jn 4:19). The more time we spend with the one who is Love, the more that love becomes our nature.\n\nWhere are you being invited to love more fully today? In your family, your parish, a stranger? Begin with one small, concrete act.',
    prayer:
      'Lord,\nTeach me to love the way You love — not calculating, not conditional, not self-protecting.\nLet my heart be slow to take offence and quick to extend grace.\nWhere I have withheld love out of fear or hurt, heal me and open me again.\nMake me, in some small way, a little reflection of Your love in the world.\nAmen.',
  },

  suffering: {
    scriptures: [
      {
        reference: 'Romans 5:3-5',
        text: 'We even boast of our afflictions, knowing that affliction produces endurance, and endurance, proven character, and proven character, hope, and hope does not disappoint, because the love of God has been poured out into our hearts through the Holy Spirit that has been given to us.',
      },
      {
        reference: '2 Corinthians 4:8-9',
        text: 'We are afflicted in every way, but not constrained; perplexed, but not driven to despair; persecuted, but not abandoned; struck down, but not destroyed.',
      },
      {
        reference: '1 Peter 4:13',
        text: 'But rejoice to the extent that you share in the sufferings of Christ, so that when his glory is revealed you may also rejoice exultantly.',
      },
    ],
    saintStory: {
      name: 'St. Thérèse Couderc',
      years: '1805–1885 AD',
      feastDay: '26 September',
      connection: 'Patron of those who suffer quietly without recognition',
      story: 'Thérèse Couderc founded the Society of Our Lady of the Retreat in the Cenacle, but then — through a series of misunderstandings and institutional decisions — she was removed from leadership and spent forty years in obscurity within the very congregation she had founded.\n\nShe was not bitter. Over those long decades, she developed a spirituality of surrender that she called "self-giving." She wrote: "Let yourself be possessed by God. Be filled with Him. Let Him act."\n\nShe suffered not dramatically but quietly — and in that quietness found a depth of union with God that her active years had not given her. Her suffering became her gift.',
    },
    reflection:
      'The Catholic tradition does not pretend that suffering is not real or that it does not hurt. The crucifix at the centre of every Catholic church is evidence that God takes suffering with complete seriousness.\n\nWhat the faith offers is not an explanation — why this, why now, why you — but a presence. Christ crucified is God who entered fully into human suffering, from the inside. He did not watch from a safe distance. He walked into Gethsemane, into the courtyard, up the hill.\n\nSuffering can break us open in ways that nothing else can — opening spaces in us that can be filled only by God. This is not a justification for pain. It is a testimony that even the darkest valleys can become places of encounter.',
    prayer:
      'Lord Jesus,\nYou know what it is to suffer. You know the weight I am carrying.\nI do not ask You to remove it without wisdom — I ask You to be with me inside it.\nLet my suffering not be wasted. Use it. Sanctify it. Let it draw me closer to Your heart.\nAnd give me just enough light for the step that is in front of me.\nAmen.',
  },

  default: {
    scriptures: [
      {
        reference: 'Psalm 46:10',
        text: '"Be still and know that I am God!"',
      },
      {
        reference: 'Matthew 11:28-30',
        text: '"Come to me, all you who labour and are burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am meek and humble of heart; and you will find rest for yourselves. For my yoke is easy, and my burden light."',
      },
      {
        reference: 'Romans 8:28',
        text: 'We know that all things work for good for those who love God, who are called according to his purpose.',
      },
    ],
    saintStory: {
      name: 'St. Teresa of Ávila',
      years: '1515–1582 AD',
      feastDay: '15 October',
      connection: 'Doctor of the Church, guide of the interior life',
      story: 'Teresa of Ávila entered religious life young, then spent nearly twenty years in spiritual mediocrity — she described herself as standing with "one foot in the world and one in God." Then, in her forties, something broke open: an encounter with a statue of the wounded Christ that brought her to her knees and began the great reformation of her soul.\n\nFrom that point she wrote two of the greatest works on prayer in the history of Christianity: The Way of Perfection and The Interior Castle. She founded seventeen reformed Carmelite monasteries, fought Church politics with wit and determination, and became a Doctor of the Church.\n\nHer most famous prayer is perhaps her most honest: "Lord, if this is how You treat Your friends, no wonder You have so few." She argued with God. She was fully human. And she became fully holy.',
    },
    reflection:
      'Whatever is on your heart today — named or unnamed, clear or tangled — you have done the right thing by bringing it here. Prayer is not a technique. It is a relationship. And relationships are built by showing up, even when you do not know what to say.\n\nSt. Teresa wrote: "Prayer is nothing else than a close sharing between friends." You do not need beautiful words. You do not need to have it figured out. Come as you are.\n\nIF you brought something specific today: God has heard it. It is held. If you came simply to be here: this, too, is prayer. The act of orienting your heart toward Him is already communion.\n\nRest here for a moment. Take a slow breath. "Be still, and know that I am God."',
    prayer:
      'Lord,\nHere I am. All of me — what I know and what I cannot name.\nThank You that You do not require eloquence. You require only honesty.\nI offer You this moment. Whatever is stirring in me — hope, confusion, gratitude, heaviness — I bring it to You.\nTeach me to pray. Teach me to rest. Teach me, as Teresa learned, that You are not far away, but as close as my own heart.\nAmen.',
  },
};

export function detectTheme(input: string): Theme {
  const lower = input.toLowerCase();
  if (/grief|grieving|lost|loss|death|died|passed away|bereavement|mourning|miss him|miss her|missing/.test(lower)) return 'grief';
  if (/anxious|anxiety|worry|worried|fear|afraid|panic|stress|stressed|nervous|overwhelmed/.test(lower)) return 'anxiety';
  if (/angry|anger|rage|furious|frustrated|frustration|irritated|annoyed/.test(lower)) return 'anger';
  if (/lonely|alone|isolated|nobody|no one|friendless|excluded|invisible/.test(lower)) return 'loneliness';
  if (/joy|joyful|happy|grateful|gratitude|thankful|blessed|wonderful|beautiful/.test(lower)) return 'joy';
  if (/forgive|forgiveness|sorry|guilt|guilty|shame|ashamed|apologise|wronged/.test(lower)) return 'forgiveness';
  if (/faith|doubt|doubting|believe|belief|trust|uncertain|questioning/.test(lower)) return 'faith';
  if (/love|loving|relationship|marriage|family|children|husband|wife|partner/.test(lower)) return 'love';
  if (/suffer|suffering|pain|hurt|sick|illness|chronic|hard|difficult|struggling/.test(lower)) return 'suffering';
  return 'default';
}

export function getSelahResponse(input: string): SelahResponse {
  const theme = detectTheme(input);
  return responses[theme];
}

export const journalEntries = [
  {
    id: 'je-01',
    date: '18 Mar 2026',
    input: 'I am struggling with feeling overwhelmed at work. Everything feels urgent and I can\'t rest.',
    theme: 'anxiety',
  },
  {
    id: 'je-02',
    date: '12 Mar 2026',
    input: 'Feeling grateful for my family — Sophie made me a card today completely unprompted. Just thankful.',
    theme: 'joy',
  },
  {
    id: 'je-03',
    date: '5 Mar 2026',
    input: 'It\'s been one year since my father passed. I still feel the grief so strongly.',
    theme: 'grief',
  },
];
