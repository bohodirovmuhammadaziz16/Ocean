import { OceanFact, OceanMission } from '../types/ocean';

export const OCEAN_MISSIONS: OceanMission[] = [
  {
    id: 'mission-marine-life',
    title: 'Dengiz hayotini top',
    description:
      'Okean katalogini o‘rganib, turli qatlamlarda yashovchi kamida 5 ta dengiz jonzotini batafsil ko‘zdan kechiring.',
    difficulty: 'Oson',
    rewardTitle: 'Okeanologiya Kuzatuvchisi',
    rewardDetail: 'Yuza va o‘rta qatlam turlari bo‘yicha dastlabki dala jurnali ochildi.',
    objectives: [
      { id: 'obj-ml-1', label: 'Kamida 5 ta jonzot pasportini ochib o‘qing', type: 'species_count', targetValue: 5 },
      { id: 'obj-ml-2', label: 'Moviy kit haqida ma’lumotni o‘rganing', type: 'specific_species', targetValue: 'blue-whale' },
      { id: 'obj-ml-3', label: 'Quyoshli zonani tadqiq qiling', type: 'zone', targetValue: 'sunlit' },
    ],
  },
  {
    id: 'mission-deep-ocean',
    title: 'Chuqur okeanni o‘rgan',
    description:
      'Quyosh nuri yetib bormaydigan Alacakaranlık, Yarim tun va Tubsiz zulmat zonalariga tushib, chuqur suv moslashuvlarini aniqlang.',
    difficulty: 'O‘rta',
    rewardTitle: 'Batiskaf Navigatori',
    rewardDetail: '1,000 metrdan pastki bosim zonalari sertifikati berildi.',
    objectives: [
      { id: 'obj-do-1', label: 'Alacakaranlık zonasini tanlang', type: 'zone', targetValue: 'twilight' },
      { id: 'obj-do-2', label: 'Yarim tun zonasini tanlang', type: 'zone', targetValue: 'midnight' },
      { id: 'obj-do-3', label: 'Tubsiz zulmat zonasini tanlang', type: 'zone', targetValue: 'abyssal' },
    ],
  },
  {
    id: 'mission-mariana',
    title: 'Mariana botig‘ini kashf et',
    description:
      'Yer yuzidagi eng chuqur nuqta — Challenger Deep joylashgan Mariana botig‘i va Hadal zonani o‘rganing.',
    difficulty: 'Murakkab',
    rewardTitle: 'Hadal Tadqiqotchisi',
    rewardDetail: '11,000 metrlik ekstremal chuqurlik ekspeditsiyasi yakunlandi.',
    objectives: [
      { id: 'obj-mt-1', label: 'Xaritada Mariana botig‘ini tanlang', type: 'location', targetValue: 'mariana-trench' },
      { id: 'obj-mt-2', label: 'Hadal zonaga sho‘ng‘ing', type: 'zone', targetValue: 'hadal' },
      { id: 'obj-mt-3', label: 'Mariana shilliq balig‘ini o‘rganing', type: 'specific_species', targetValue: 'mariana-snailfish' },
    ],
  },
  {
    id: 'mission-rare-creatures',
    title: 'Noyob jonzotlarni aniqlash',
    description:
      'Biolyuminestsent va ekstremal chuqurlikda yashovchi kamida 4 ta noyob chuqur okean jonzotini aniqlang.',
    difficulty: 'Murakkab',
    rewardTitle: 'Biolyuminestsensiya Mutaxassisi',
    rewardDetail: 'Noyob chuqur suv turlari arxivi to‘liq faollashtirildi.',
    objectives: [
      { id: 'obj-rc-1', label: 'Kamida 4 ta noyob chuqur suv turini oching', type: 'deep_rare', targetValue: 4 },
      { id: 'obj-rc-2', label: 'Anglerfish (Chiroqchi baliq)ni tekshiring', type: 'specific_species', targetValue: 'anglerfish' },
      { id: 'obj-rc-3', label: 'Giant isopod haqida ma’lumot oling', type: 'specific_species', targetValue: 'giant-isopod' },
    ],
  },
  {
    id: 'mission-coral-reefs',
    title: 'Marjon riflarini o‘rgan',
    description:
      'Okeanlarning eng boy ekotizimi bo‘lgan marjon riflari va ularni asrashga oid hududlarni tadqiq qiling.',
    difficulty: 'Oson',
    rewardTitle: 'Rif Himoyachisi',
    rewardDetail: 'Marjon ekotizimlari muhofazasi bo‘yicha bilimlar tasdiqlandi.',
    objectives: [
      { id: 'obj-cr-1', label: 'Xaritada Buyuk To‘siq rifini oching', type: 'location', targetValue: 'great-barrier-reef' },
      { id: 'obj-cr-2', label: 'Xaritada Qizil dengizni o‘rganing', type: 'location', targetValue: 'red-sea' },
      { id: 'obj-cr-3', label: 'Kamida 4 ta rif jonzotini ko‘ring', type: 'coral_species', targetValue: 4 },
    ],
  },
];

export interface VerifiedStat {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  note: string;
}

export const VERIFIED_OCEAN_STATS: VerifiedStat[] = [
  {
    id: 'surface-cover',
    value: 71,
    suffix: '%',
    label: 'Yer yuzasining okean bilan qoplangan qismi',
    note: 'NOAA ma’lumotiga ko‘ra sayyora suv qatlami',
  },
  {
    id: 'avg-depth',
    value: 3688,
    suffix: ' m',
    label: 'Jahon okeanining o‘rtacha chuqurligi',
    note: 'NOAA National Ocean Service hisob-kitobi',
  },
  {
    id: 'max-depth',
    value: 10984,
    suffix: ' m',
    label: 'Challenger Deep maksimal chuqurligi',
    note: 'Mariana botig‘ining eng chuqur o‘lchangan nuqtasi',
  },
  {
    id: 'unexplored',
    value: 73,
    prefix: '~',
    suffix: '%',
    label: 'Yuqori aniqlikda xaritaga tushirilmagan dengiz tubi',
    note: 'Seabed 2030 loyihasi (2024–2025 ma’lumotlari asosida ~26% xaritalangan)',
  },
];

export interface EducationTopic {
  id: string;
  category: string;
  title: string;
  summary: string;
  detail: string;
}

export const EDUCATION_TOPICS: EducationTopic[] = [
  {
    id: 'ecosystems',
    category: 'Ekotizimlar',
    title: 'Okean ekotizimlari va oziq zanjiri',
    summary: 'Fitoplanktondan tortib moviy kitlargacha bo‘lgan hayotiy bog‘liqlik.',
    detail:
      'Okean ekotizimlari yuqori qatlamdagi quyosh energiyasidan ozuqa oluvchi mikroskopik fitoplanktonlardan boshlanadi. Chuqurlik oshgani sari hayot yuqoridan tushadigan organik zarralar («dengiz qori») hamda gidrotermal buloqlardagi xemosintezga tayanadi.',
  },
  {
    id: 'deep-creatures',
    category: 'Moslashuv',
    title: 'Chuqur dengiz jonzotlarining mo‘jizalari',
    summary: 'Ekstremal bosim, sovuq va mutlaq zulmatda omon qolish sirlari.',
    detail:
      '1,000 metrdan pastda jonzotlar havo pufakchalaridan xoli bo‘ladi, suyaklari yumshoqroq shakllanadi va hujayra membranalarini bosimdan himoyalovchi maxsus molekulalar ishlab chiqaradi. Ko‘pchilik turlar muloqot va ov uchun biolyuminestsent nur chiqaradi.',
  },
  {
    id: 'currents',
    category: 'Gidrologiya',
    title: 'Global okean oqimlari konveyeri',
    summary: 'Termohalin aylanish sayyora iqlimini qanday muvozanatlashtiradi.',
    detail:
      'Harorat va sho‘rlanish farqidan yuzaga keluvchi termohalin oqimlar («Buyuk okean konveyeri») issiqlikni ekvatordan qutblarga tashiydi. Golfstrim va Antarktika sirkumpolyar oqimlari atmosfera harorati va yog‘ingarchilikni tartibga soladi.',
  },
  {
    id: 'coral-reefs',
    category: 'Bioxilma-xillik',
    title: 'Marjon riflari — dengiz o‘rmonlari',
    summary: 'Okean maydonining 1% dan kamida turlarning chorak qismi jamlangan.',
    detail:
      'Marjon poliplari ming yillar davomida ohaktosh qoyalarini barpo etadi. Bu riflar to‘lqinlarni susaytirib qirg‘oqlarni himoya qiladi hamda millionlab baliq va umurtqasizlar uchun ko‘payish maskani vazifasini bajaradi.',
  },
  {
    id: 'conservation',
    category: 'Ekologiya',
    title: 'Okeanlarni asrash va kislotalanish',
    summary: 'Plastik ifloslanish, suv isishi va barqaror baliqchilik muammolari.',
    detail:
      'Okean insoniyat chiqargan ortiqcha issiqlikning 90 foizidan ortig‘ini va karbonat angidridning qariyb chorak qismini yutadi. Bu esa suvning kislotalanishiga va marjonlarning oqarishiga olib kelmoqda. Muhofaza qilinadigan dengiz hududlarini kengaytirish hayotiy zaruratdir.',
  },
  {
    id: 'technology',
    category: 'Texnologiya',
    title: 'Chuqur suv tadqiqot texnologiyalari',
    summary: 'Masofadan boshqariluvchi apparatlar (ROV), batiskaflar va ko‘p nurli sonarlar.',
    detail:
      'Titan qotishmasidan yasalgan sferik kabinali boshqariladigan batiskaflar (masalan, Alvin va Limiting Factor) hamda avtonom suv osti robotlari (AUV) olimlarga 11 kilometr chuqurlikdagi gidrotermal buloqlar va yangi turlarni o‘rganish imkonini bermoqda.',
  },
];

export const OCEAN_FACTS: OceanFact[] = [
  {
    id: 'fact-1',
    category: 'Kislorod',
    title: 'Sayyora nafasi',
    fact: 'Yer atmosferasidagi kislorodning 50% dan 80% gacha qismi okeanlardagi fitoplanktonlar, xususan Prochlorococcus bakteriyalari tomonidan ishlab chiqariladi.',
    sourceNote: 'NOAA National Ocean Service',
  },
  {
    id: 'fact-2',
    category: 'Geologiya',
    title: 'Eng uzun tog‘ tizmasi suv ostida',
    fact: 'O‘rta okean tog‘ tizmasi Yer yuzasining 65,000 kilometrdan ortiq masofasiga cho‘zilgan bo‘lib, u quruqlikdagi And va Himolay tog‘laridan bir necha barobar uzundir.',
    sourceNote: 'Woods Hole Oceanographic Institution',
  },
  {
    id: 'fact-3',
    category: 'Chuqurlik',
    title: 'Everestdan ham chuqurroq',
    fact: 'Agar Everest cho‘qqisi (8,849 m) Mariana botig‘ining eng tubiga (10,984 m) joylashtirilsa, uning cho‘qqisi ustida yana 2 kilometrdan ortiq suv qatlami qoladi.',
    sourceNote: 'Bathymetric Survey / NOAA',
  },
  {
    id: 'fact-4',
    category: 'Biologiya',
    title: 'Sayyoradagi eng katta migratsiya',
    fact: 'Har kecha milliardlab mezopelagik baliqlar, krill va meduzalar 200–1,000 metr chuqurlikdan yuzaga ko‘tariladi va tongda yana pastga tushadi. Bu Yer yuzidagi eng yirik ommaviy ko‘chishdir.',
    sourceNote: 'MBARI (Monterey Bay Aquarium Research Institute)',
  },
  {
    id: 'fact-5',
    category: 'Gidrotermiya',
    title: 'Quyoshsiz hayot manbai',
    fact: '1977 yilda Galápagos riftida gidrotermal buloqlar kashf etilgach, hayot quyosh nuri va fotosintezsiz ham — faqat mineral kimyoviy energiya (xemosintez) orqali yashashi isbotlandi.',
    sourceNote: 'WHOI Alvin Expedition 1977',
  },
  {
    id: 'fact-6',
    category: 'Harorat va bosim',
    title: 'Qaynamaydigan o‘ta issiq suv',
    fact: 'Chuqur okean tubidagi gidrotermal buloqlardan chiquvchi suv +350 °C dan +400 °C gacha qiziydi, biroq ulkan gidrostatik bosim tufayli u bug‘lanib ketmaydi.',
    sourceNote: 'NOAA Ocean Exploration',
  },
  {
    id: 'fact-7',
    category: 'Tarix',
    title: 'Suv osti muzeylari',
    fact: 'Okean tubida qadimiy kemalar va suv bosgan shaharlardan iborat tarixiy yodgorliklar quruqlikdagi barcha muzeylardagidan ko‘proq artefaktlarni saqlaydi.',
    sourceNote: 'UNESCO Underwater Cultural Heritage',
  },
  {
    id: 'fact-8',
    category: 'Tovush',
    title: 'Okeanda tovush tezligi',
    fact: 'Tovush suvda havodagiga qaraganda qariyb 4.3 barobar tezroq (sekundiga ~1,500 metr) tarqaladi. Shuning uchun kitlar yuzlab kilometr masofadan muloqot qila oladi.',
    sourceNote: 'Acoustics in the Ocean / NOAA',
  },
  {
    id: 'fact-9',
    category: 'Uzoq umr',
    title: '400 yoshli akula',
    fact: 'Shimoliy Atlantika va Arktikada yashovchi Grenlandiya akulasi (Somniosus microcephalus) taxminan 250–400 yil umr ko‘rib, ma’lum umurtqali hayvonlar orasida rekordchi sanaladi.',
    sourceNote: 'Science Journal (Nielsen et al., 2016)',
  },
  {
    id: 'fact-10',
    category: 'Biolyuminestsensiya',
    title: 'Tirik nur tili',
    fact: 'Ochiq okeanda 200 dan 1,000 metrgacha bo‘lgan chuqurlikda yashovchi hayvon turlarining 75 foizdan ortig‘i biolyuminestsensiya — o‘z tanasidan nur chiqarish qobiliyatiga ega.',
    sourceNote: 'MBARI Deep-Sea Bioluminescence Study',
  },
  {
    id: 'fact-11',
    category: 'Sho‘rlik',
    title: 'Tuzli okean xazinasi',
    fact: 'Okean suvining o‘rtacha sho‘rligi 35 gramm/litrni (3.5%) tashkil qiladi. Agar barcha okeanlardagi tuz quruqlikka yoyilsa, taxminan 150 metr qalinlikdagi tuz qatlami hosil bo‘lardi.',
    sourceNote: 'USGS Water Science',
  },
  {
    id: 'fact-12',
    category: 'Ekologiya',
    title: 'Issiqlik ombori',
    fact: 'Okean suvlari atmosferadagidan minglab marta ko‘p issiqlik sig‘imiga ega bo‘lib, global iqlim tizimidagi ortiqcha issiqlikning 90 foizdan ortig‘ini o‘ziga singdiradi.',
    sourceNote: 'IPCC / NASA Ocean Climate',
  },
];
