export interface BatikMotif {
  id: string;
  name: string;
  nameLocal: string;
  origin: string;
  province: string;
  discovered: string;
  dynasty: string;
  philosophy: string;
  philosophyShort: string;
  colors: string[];
  accentColor: string;
  rarity: 'Sangat Langka' | 'Langka' | 'Terkenal' | 'Umum';
  usage: string;
  usageList: string[];
  unesco: boolean;
  symbol: string;
  targetFile: string; // .mind file
  description: string;
  funFact: string;
}

export const BATIK_MOTIFS: BatikMotif[] = [
  {
    id: 'kawung',
    name: 'Batik Kawung',
    nameLocal: 'ꦏꦮꦸꦁ',
    origin: 'Yogyakarta',
    province: 'Daerah Istimewa Yogyakarta',
    discovered: 'Abad ke-13',
    dynasty: 'Kerajaan Mataram Kuno',
    philosophy:
      'Kawung melambangkan kesempurnaan, kemurnian jiwa, dan harapan agar manusia selalu mengingat asal-usulnya. Motif ini terinspirasi dari buah kolang-kaling yang tersusun simetris, melambangkan empat arah mata angin dan pusat alam semesta.',
    philosophyShort: 'Kesempurnaan & kemurnian jiwa',
    colors: ['#1a1209', '#c9a84c', '#8b6914', '#f0d080'],
    accentColor: '#c9a84c',
    rarity: 'Sangat Langka',
    usage: 'Pakaian kerajaan dan upacara adat',
    usageList: ['Pakaian Raja & Bangsawan', 'Upacara Keraton', 'Ritual Adat Jawa'],
    unesco: true,
    symbol: '◈',
    targetFile: '/targets/kawung.mind',
    description:
      'Salah satu motif batik tertua di Jawa. Pola lingkaran yang saling bersinggungan mencerminkan harmoni semesta.',
    funFact: 'Dahulu hanya boleh dipakai oleh keluarga kerajaan Mataram.',
  },
  {
    id: 'parang',
    name: 'Batik Parang',
    nameLocal: 'ꦥꦫꦁ',
    origin: 'Surakarta (Solo)',
    province: 'Jawa Tengah',
    discovered: 'Abad ke-16',
    dynasty: 'Kesultanan Mataram Islam',
    philosophy:
      'Parang berasal dari kata "pereng" (lereng). Motif ini menggambarkan semangat yang tidak pernah putus, seperti ombak laut yang terus bergerak menerjang karang. Melambangkan kekuatan, kewibawaan, dan keteguhan hati seorang pemimpin.',
    philosophyShort: 'Semangat tak pernah padam',
    colors: ['#0a0805', '#d4af37', '#8b0000', '#cc8800'],
    accentColor: '#d4af37',
    rarity: 'Langka',
    usage: 'Upacara adat dan pernikahan keraton',
    usageList: ['Pernikahan Keraton', 'Upacara Wisuda', 'Pakaian Pejabat'],
    unesco: true,
    symbol: '⟋',
    targetFile: '/targets/parang.mind',
    description: 'Pola diagonal menyerupai bilah pedang. Motif sakral yang dulu dilarang dipakai rakyat biasa.',
    funFact: 'Batik Parang Rusak dilarang dipakai selain keturunan raja pada masa Kesultanan Mataram.',
  },
  {
    id: 'mega-mendung',
    name: 'Batik Mega Mendung',
    nameLocal: 'مڬا ميندوڠ',
    origin: 'Cirebon',
    province: 'Jawa Barat',
    discovered: 'Abad ke-17',
    dynasty: 'Kesultanan Cirebon',
    philosophy:
      'Mega Mendung menggambarkan awan yang membawa hujan sebagai simbol kesuburan dan pemberi kehidupan. Motif ini merupakan perpaduan budaya Tiongkok dan Jawa, melambangkan kesabaran, ketenangan pikiran, dan jiwa yang lapang.',
    philosophyShort: 'Kesuburan & ketenangan jiwa',
    colors: ['#0a1628', '#1565c0', '#42a5f5', '#e3f2fd'],
    accentColor: '#42a5f5',
    rarity: 'Terkenal',
    usage: 'Pakaian formal dan dekorasi rumah',
    usageList: ['Busana Formal', 'Dekorasi Interior', 'Hadiah Diplomatik'],
    unesco: true,
    symbol: '☁',
    targetFile: '/targets/mega-mendung.mind',
    description:
      'Motif awan dengan gradasi warna khas, hasil akulturasi budaya Tionghoa-Jawa di pesisir Cirebon.',
    funFact: 'Warna biru pada Mega Mendung terinspirasi dari keramik biru putih China abad ke-14.',
  },
  {
    id: 'truntum',
    name: 'Batik Truntum',
    nameLocal: 'ꦠꦿꦸꦤ꧀ꦠꦸꦩ꧀',
    origin: 'Surakarta (Solo)',
    province: 'Jawa Tengah',
    discovered: 'Abad ke-18',
    dynasty: 'Kasunanan Surakarta',
    philosophy:
      'Truntum dari kata "taruntum" (tumbuh kembali). Diciptakan Kanjeng Ratu Beruk untuk menarik kembali cinta Raja yang telah berlalu. Melambangkan cinta yang tulus, abadi, dan selalu tumbuh kembali meski pernah layu.',
    philosophyShort: 'Cinta abadi yang selalu tumbuh',
    colors: ['#0a1a0a', '#2e7d32', '#81c784', '#f1f8e9'],
    accentColor: '#66bb6a',
    rarity: 'Langka',
    usage: 'Pernikahan adat Jawa',
    usageList: ['Pernikahan Adat', 'Lamaran', 'Busana Orang Tua Pengantin'],
    unesco: false,
    symbol: '✿',
    targetFile: '/targets/truntum.mind',
    description: 'Motif bunga bintang kecil berlatar gelap. Dipakai orang tua pengantin sebagai doa restu.',
    funFact: 'Dalam tradisi Jawa, batik ini wajib dikenakan orang tua saat prosesi pernikahan.',
  },
  {
    id: 'sidomukti',
    name: 'Batik Sidomukti',
    nameLocal: 'ꦱꦶꦢꦺꦴꦩꦸꦏ꧀ꦠꦶ',
    origin: 'Surakarta (Solo)',
    province: 'Jawa Tengah',
    discovered: 'Abad ke-18',
    dynasty: 'Kasunanan Surakarta Hadiningrat',
    philosophy:
      'Sido berarti "terus-menerus" dan mukti berarti "mulia dan sejahtera". Sidomukti melambangkan harapan akan kehidupan yang penuh kemuliaan, kemakmuran, dan kebahagiaan yang abadi bagi pasangan yang menikah.',
    philosophyShort: 'Kemakmuran & kemuliaan abadi',
    colors: ['#1a0a2e', '#7b1fa2', '#ce93d8', '#f3e5f5'],
    accentColor: '#ab47bc',
    rarity: 'Umum',
    usage: 'Pernikahan adat Jawa',
    usageList: ['Busana Pengantin', 'Akad Nikah', 'Upacara Adat Solo'],
    unesco: false,
    symbol: '⬡',
    targetFile: '/targets/sidomukti.mind',
    description: 'Motif geometris dengan unsur garuda dan tumbuhan. Melambangkan keagungan dan kemakmuran.',
    funFact: 'Batik Sidomukti wajib dipakai pengantin dalam prosesi adat Surakarta.',
  },
];

export const getBatikById = (id: string): BatikMotif | undefined =>
  BATIK_MOTIFS.find((b) => b.id === id);
