export type SafetyLevel = "Selamat" | "Berhati-hati" | "Bahaya";
export type Trend = "Naik" | "Stabil" | "Turun";

export type DataSourceRef = {
  name: string;
  url: string;
  note: string;
};

export type SeaForecast = {
  location: string;
  state: string;
  waveHeightM: number;
  windKmh: number;
  rainChance: number;
  safety: SafetyLevel;
  warning: string;
  updatedAt: string;
  source: DataSourceRef;
};

export type FishZone = {
  name: string;
  distanceKm: number;
  bearing: string;
  species: string;
  probability: number;
  seaSurfaceTempC: number;
  chlorophyllIndex: number;
  x: number;
  y: number;
  source: DataSourceRef;
};

export type CropRecommendation = {
  area: string;
  soil: string;
  crop: string;
  suitability: number;
  expectedYield: string;
  risk: string;
  reason: string;
  source: DataSourceRef;
};

export type MarketPrice = {
  item: string;
  category: "Ikan" | "Tani" | "Input";
  price: number;
  unit: string;
  location: string;
  trend: Trend;
  source: DataSourceRef;
};

export type SalesPlace = {
  name: string;
  category: "Nelayan" | "Petani";
  location: string;
  address: string;
  produce: string[];
  operatingHours: string;
  facility: string;
  contact: string;
  mapLabel: string;
  source: DataSourceRef;
};

export type MalaysiaArea = {
  name: string;
  region: "Utara" | "Tengah" | "Selatan" | "Pantai Timur" | "Borneo";
  category: "Negeri" | "Wilayah Persekutuan";
  coastalHub: string;
  agroFocus: string[];
  fisheryFocus: string[];
  recommendedCrop: string;
  marketHub: string;
  mainRisk: string;
  pilotUseCase: string;
  source: DataSourceRef;
};

const sourceRefs = {
  seaWeather: {
    name: "Data contoh MVP - OpenWeather / METMalaysia",
    url: "https://openweathermap.org/api",
    note: "Nilai cuaca dalam demo ini ialah simulasi. Integrasi live boleh menggunakan OpenWeather dahulu dan METMalaysia apabila akses rasmi tersedia.",
  },
  fishZone: {
    name: "Data contoh MVP - NOAA / Global Fishing Watch",
    url: "https://www.noaa.gov",
    note: "Kebarangkalian zon ikan ialah simulasi berdasarkan konsep suhu permukaan laut, chlorophyll dan sejarah tangkapan.",
  },
  cropRecommendation: {
    name: "Data contoh MVP - DOA / MARDI",
    url: "https://www.doa.gov.my",
    note: "Cadangan tanaman ialah contoh awal berdasarkan jenis tanah, kawasan dan panduan agronomi umum.",
  },
  farmingCalendar: {
    name: "Data contoh MVP - MARDI / DOA",
    url: "https://www.mardi.gov.my",
    note: "Jadual tanaman ialah contoh kerja ladang dan perlu dipadankan dengan SOP tanaman sebenar mengikut varieti.",
  },
  fishPrice: {
    name: "Data contoh MVP - LKIM",
    url: "https://www.lkim.gov.my",
    note: "Harga ikan ialah data contoh untuk UI. Integrasi live boleh menggunakan data LKIM atau kemasukan harga pusat pendaratan.",
  },
  farmPrice: {
    name: "Data contoh MVP - FAMA",
    url: "https://hqportal.fama.gov.my",
    note: "Harga hasil tani ialah data contoh untuk UI. Integrasi live boleh menggunakan FAMA atau data.gov.my.",
  },
  inputPrice: {
    name: "Data contoh MVP - Data.gov.my / pembekal input",
    url: "https://data.gov.my",
    note: "Harga input ladang ialah contoh dan boleh diganti dengan dataset kerajaan atau harga pembekal berdaftar.",
  },
  marketplace: {
    name: "Data contoh MVP - input koperasi / pemborong",
    url: "https://data.gov.my",
    note: "Permintaan pembeli ialah contoh. Dalam sistem sebenar, data datang daripada akaun pemborong, koperasi atau marketplace dalaman.",
  },
  fisherSalesPlace: {
    name: "Data contoh MVP - LKIM / Google Maps",
    url: "https://www.lkim.gov.my",
    note: "Lokasi jualan nelayan ialah contoh berdasarkan konsep jeti pendaratan dan pasar ikan setempat.",
  },
  farmerSalesPlace: {
    name: "Data contoh MVP - FAMA / pasar tani",
    url: "https://hqportal.fama.gov.my",
    note: "Lokasi jualan petani ialah contoh berdasarkan konsep agrobazaar, pusat pengumpulan dan pasar tani.",
  },
  nationalCoverage: {
    name: "Data contoh MVP - data.gov.my / DOA / LKIM / FAMA",
    url: "https://data.gov.my",
    note: "Liputan kawasan ialah data contoh untuk prototype. Sistem sebenar boleh menggabungkan dataset negeri, daerah, FAMA, LKIM, DOA dan data.gov.my.",
  },
};

export const seaForecasts: SeaForecast[] = [
  {
    location: "Kuala Besut",
    state: "Terengganu",
    waveHeightM: 0.8,
    windKmh: 14,
    rainChance: 32,
    safety: "Selamat",
    warning: "Keadaan laut sesuai untuk bot kecil sehingga 12 batu nautika.",
    updatedAt: "10:00 AM",
    source: sourceRefs.seaWeather,
  },
  {
    location: "Tok Bali",
    state: "Kelantan",
    waveHeightM: 1.4,
    windKmh: 24,
    rainChance: 48,
    safety: "Berhati-hati",
    warning: "Angin timur sederhana. Semak semula sebelum keluar petang.",
    updatedAt: "10:00 AM",
    source: sourceRefs.seaWeather,
  },
  {
    location: "Mersing",
    state: "Johor",
    waveHeightM: 2.1,
    windKmh: 36,
    rainChance: 72,
    safety: "Bahaya",
    warning: "Risiko ribut dan ombak tinggi. Elakkan aktiviti laut.",
    updatedAt: "10:00 AM",
    source: sourceRefs.seaWeather,
  },
];

export const fishZones: FishZone[] = [
  {
    name: "Zon A - Kuala Besut Utara",
    distanceKm: 12,
    bearing: "Timur Laut",
    species: "Tongkol",
    probability: 82,
    seaSurfaceTempC: 28.4,
    chlorophyllIndex: 0.72,
    x: 24,
    y: 34,
    source: sourceRefs.fishZone,
  },
  {
    name: "Zon B - Pulau Perhentian Barat",
    distanceKm: 18,
    bearing: "Timur",
    species: "Kembung",
    probability: 68,
    seaSurfaceTempC: 29.1,
    chlorophyllIndex: 0.61,
    x: 58,
    y: 48,
    source: sourceRefs.fishZone,
  },
  {
    name: "Zon C - Tumpat Selatan",
    distanceKm: 9,
    bearing: "Utara",
    species: "Selar",
    probability: 54,
    seaSurfaceTempC: 30.2,
    chlorophyllIndex: 0.44,
    x: 72,
    y: 24,
    source: sourceRefs.fishZone,
  },
];

export const cropRecommendations: CropRecommendation[] = [
  {
    area: "Kedah",
    soil: "Aluvial",
    crop: "Padi",
    suitability: 91,
    expectedYield: "5.8 tan/ha",
    risk: "Banjir kilat ketika hujan berpanjangan",
    reason: "Tanah aluvial dan sistem pengairan sesuai untuk sawah intensif.",
    source: sourceRefs.cropRecommendation,
  },
  {
    area: "Muar",
    soil: "Lom berpasir",
    crop: "Cili",
    suitability: 84,
    expectedYield: "16 tan/ha",
    risk: "Hawar daun jika kelembapan tinggi",
    reason: "Cuaca minggu depan memberi ruang tanam sebelum fasa hujan.",
    source: sourceRefs.cropRecommendation,
  },
  {
    area: "Cameron Highlands",
    soil: "Tanah tinggi organik",
    crop: "Salad",
    suitability: 88,
    expectedYield: "20 tan/ha",
    risk: "Reput akar akibat air bertakung",
    reason: "Suhu rendah dan cahaya sederhana menyokong sayuran daun.",
    source: sourceRefs.cropRecommendation,
  },
  {
    area: "Johor",
    soil: "Laterit",
    crop: "Nanas",
    suitability: 86,
    expectedYield: "55 tan/ha",
    risk: "Serangan koya jika kawalan ladang lemah",
    reason: "Tanah laterit bersaliran baik sesuai untuk nanas berskala besar.",
    source: sourceRefs.cropRecommendation,
  },
];

export const farmingCalendar = [
  {
    week: "Minggu 1",
    task: "Semak pH tanah dan pilih batas tinggi",
    crop: "Cili",
    priority: "Tinggi",
    source: sourceRefs.farmingCalendar,
  },
  {
    week: "Minggu 2",
    task: "Pindah anak benih selepas hujan reda",
    crop: "Cili",
    priority: "Tinggi",
    source: sourceRefs.farmingCalendar,
  },
  {
    week: "Minggu 3",
    task: "Baja NPK awal dan siraman pagi",
    crop: "Cili",
    priority: "Sederhana",
    source: sourceRefs.farmingCalendar,
  },
  {
    week: "Minggu 4",
    task: "Pantau tompok daun dan pasang perangkap serangga",
    crop: "Cili",
    priority: "Tinggi",
    source: sourceRefs.farmingCalendar,
  },
];

export const marketPrices: MarketPrice[] = [
  {
    item: "Ikan Tongkol",
    category: "Ikan",
    price: 12.5,
    unit: "kg",
    location: "Terengganu",
    trend: "Naik",
    source: sourceRefs.fishPrice,
  },
  {
    item: "Ikan Kembung",
    category: "Ikan",
    price: 14.2,
    unit: "kg",
    location: "Kelantan",
    trend: "Stabil",
    source: sourceRefs.fishPrice,
  },
  {
    item: "Cili Merah",
    category: "Tani",
    price: 16.8,
    unit: "kg",
    location: "Johor",
    trend: "Naik",
    source: sourceRefs.farmPrice,
  },
  {
    item: "Padi",
    category: "Tani",
    price: 1.3,
    unit: "kg",
    location: "Kedah",
    trend: "Stabil",
    source: sourceRefs.farmPrice,
  },
  {
    item: "Baja NPK",
    category: "Input",
    price: 92,
    unit: "beg",
    location: "Nasional",
    trend: "Turun",
    source: sourceRefs.inputPrice,
  },
];

export const marketplaceLeads = [
  {
    buyer: "Pemborong Pantai Timur",
    demand: "Tongkol segar",
    volume: "500 kg",
    offer: "RM12.80/kg",
    source: sourceRefs.marketplace,
  },
  {
    buyer: "Restoran Laut Kuala Terengganu",
    demand: "Kembung dan selar",
    volume: "120 kg",
    offer: "Pickup harian",
    source: sourceRefs.marketplace,
  },
  {
    buyer: "Koperasi Tani Muar",
    demand: "Cili merah gred A",
    volume: "300 kg",
    offer: "Kontrak 4 minggu",
    source: sourceRefs.marketplace,
  },
];

export const salesPlaces: SalesPlace[] = [
  {
    name: "Jeti Pendaratan Kuala Besut",
    category: "Nelayan",
    location: "Besut, Terengganu",
    address: "Jeti LKIM Kuala Besut",
    produce: ["Tongkol", "Kembung", "Selar", "Sotong"],
    operatingHours: "6:00 AM - 12:00 PM",
    facility: "Lelong harian, ais, timbang dan pickup pemborong",
    contact: "09-690 0001",
    mapLabel: "12 km dari zon ikan utama",
    source: sourceRefs.fisherSalesPlace,
  },
  {
    name: "Pasar Bisik Tok Bali",
    category: "Nelayan",
    location: "Pasir Puteh, Kelantan",
    address: "Kompleks Perikanan Tok Bali",
    produce: ["Ikan segar", "Udang", "Ketam"],
    operatingHours: "5:30 AM - 11:30 AM",
    facility: "Jualan borong, lelong pantai dan tempahan restoran",
    contact: "09-778 0002",
    mapLabel: "Dekat laluan bot pesisir",
    source: sourceRefs.fisherSalesPlace,
  },
  {
    name: "Pusat Jualan Ladang Muar",
    category: "Petani",
    location: "Muar, Johor",
    address: "Kawasan Pertanian Parit Jawa",
    produce: ["Cili merah", "Timun", "Terung", "Sayur daun"],
    operatingHours: "8:00 AM - 6:00 PM",
    facility: "Jual terus, pembungkusan dan booking penghantaran",
    contact: "06-952 0003",
    mapLabel: "Laluan pickup pemborong Johor",
    source: sourceRefs.farmerSalesPlace,
  },
  {
    name: "Agrobazaar Kedah",
    category: "Petani",
    location: "Alor Setar, Kedah",
    address: "Pusat Pengumpulan Hasil Tani Kedah",
    produce: ["Padi", "Mangga", "Sayur kampung"],
    operatingHours: "8:30 AM - 5:30 PM",
    facility: "Jualan hasil tani, FAMA grading dan kontrak bekalan",
    contact: "04-730 0004",
    mapLabel: "Hub agromakanan utara",
    source: sourceRefs.farmerSalesPlace,
  },
];

export const malaysiaAreas: MalaysiaArea[] = [
  {
    name: "Johor",
    region: "Selatan",
    category: "Negeri",
    coastalHub: "Mersing, Pontian, Batu Pahat",
    agroFocus: ["Nanas", "Sayur", "Kelapa sawit"],
    fisheryFocus: ["Kembung", "Sotong", "Udang"],
    recommendedCrop: "Nanas",
    marketHub: "Pasar Borong Pandan / FAMA Johor",
    mainRisk: "Ribut pantai timur dan banjir rendah",
    pilotUseCase: "Gabungan amaran laut Mersing dan kontrak hasil nanas.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Kedah",
    region: "Utara",
    category: "Negeri",
    coastalHub: "Kuala Kedah, Langkawi, Yan",
    agroFocus: ["Padi", "Mangga", "Sayur kampung"],
    fisheryFocus: ["Ikan pelagik", "Udang", "Ketam"],
    recommendedCrop: "Padi",
    marketHub: "Agrobazaar Kedah / pusat padi MADA",
    mainRisk: "Banjir sawah dan perubahan jadual air",
    pilotUseCase: "Kalendar padi dan harga padi mengikut musim.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Kelantan",
    region: "Pantai Timur",
    category: "Negeri",
    coastalHub: "Tok Bali, Tumpat, Bachok",
    agroFocus: ["Tembakau alternatif", "Padi", "Sayur"],
    fisheryFocus: ["Kembung", "Tongkol", "Ketam"],
    recommendedCrop: "Padi",
    marketHub: "Pasar Borong Wakaf Che Yeh / Tok Bali",
    mainRisk: "Monsun timur laut dan banjir sungai",
    pilotUseCase: "Amaran laut Tok Bali dan jualan ikan segar.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Melaka",
    region: "Selatan",
    category: "Negeri",
    coastalHub: "Kuala Sungai Baru, Umbai",
    agroFocus: ["Cili", "Sayur", "Melon"],
    fisheryFocus: ["Ikan pantai", "Kupang", "Udang"],
    recommendedCrop: "Cili",
    marketHub: "Pasar Borong Melaka / pasar tani",
    mainRisk: "Hujan lebat setempat dan tekanan penyakit cili",
    pilotUseCase: "Cadangan tanaman bernilai tinggi untuk kebun kecil.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Negeri Sembilan",
    region: "Selatan",
    category: "Negeri",
    coastalHub: "Port Dickson",
    agroFocus: ["Getah", "Sayur", "Buah-buahan"],
    fisheryFocus: ["Ikan pantai", "Udang", "Ketam"],
    recommendedCrop: "Sayur daun",
    marketHub: "Pasar Borong Seremban / Port Dickson",
    mainRisk: "Hujan ribut dan tekanan perosak sayur",
    pilotUseCase: "Pantau kebun sayur dan harga borong Seremban.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Pahang",
    region: "Pantai Timur",
    category: "Negeri",
    coastalHub: "Kuantan, Rompin, Pekan",
    agroFocus: ["Durian", "Sayur tanah tinggi", "Kelapa sawit"],
    fisheryFocus: ["Tongkol", "Kerapu", "Sotong"],
    recommendedCrop: "Durian",
    marketHub: "FAMA Pahang / pelabuhan Kuantan",
    mainRisk: "Banjir monsun dan tanah runtuh tanah tinggi",
    pilotUseCase: "Amaran banjir kebun dan pendaratan ikan Rompin.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Perak",
    region: "Utara",
    category: "Negeri",
    coastalHub: "Lumut, Pangkor, Kuala Sepetang",
    agroFocus: ["Padi", "Sayur", "Akuakultur"],
    fisheryFocus: ["Ikan bilis", "Udang", "Ketam"],
    recommendedCrop: "Sayur campuran",
    marketHub: "Pasar Borong Ipoh / Lumut",
    mainRisk: "Banjir kilat dan kualiti air akuakultur",
    pilotUseCase: "Pantau kolam akuakultur dan harga ikan pesisir.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Perlis",
    region: "Utara",
    category: "Negeri",
    coastalHub: "Kuala Perlis",
    agroFocus: ["Harumanis", "Padi", "Tebu"],
    fisheryFocus: ["Ikan pantai", "Udang", "Ketam"],
    recommendedCrop: "Harumanis",
    marketHub: "Kuala Perlis / FAMA Perlis",
    mainRisk: "Kemarau dan gelombang haba",
    pilotUseCase: "Ramalan cuaca untuk jadual Harumanis.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Pulau Pinang",
    region: "Utara",
    category: "Negeri",
    coastalHub: "Batu Maung, Balik Pulau",
    agroFocus: ["Durian", "Sayur", "Akuakultur"],
    fisheryFocus: ["Ikan pantai", "Udang", "Kerang"],
    recommendedCrop: "Durian",
    marketHub: "Pasar Borong Batu Lanchang / Batu Maung",
    mainRisk: "Ribut petir dan tekanan pembangunan kawasan tani",
    pilotUseCase: "Hub jualan terus nelayan dan kebun Balik Pulau.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Sabah",
    region: "Borneo",
    category: "Negeri",
    coastalHub: "Kota Kinabalu, Sandakan, Tawau",
    agroFocus: ["Koko", "Sayur tanah tinggi", "Kelapa sawit"],
    fisheryFocus: ["Tuna", "Udang", "Ikan karang"],
    recommendedCrop: "Koko",
    marketHub: "Tawau / Kota Kinabalu / Sandakan",
    mainRisk: "Laut bergelora, banjir dan jarak logistik",
    pilotUseCase: "Peta zon ikan dan logistik jualan pantai timur Sabah.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Sarawak",
    region: "Borneo",
    category: "Negeri",
    coastalHub: "Kuching, Bintulu, Miri",
    agroFocus: ["Lada", "Sagu", "Kelapa sawit"],
    fisheryFocus: ["Ikan laut dalam", "Udang", "Ketam"],
    recommendedCrop: "Lada",
    marketHub: "Kuching / Bintulu / Miri",
    mainRisk: "Banjir pedalaman dan kos logistik",
    pilotUseCase: "Pantau tanaman lada dan pendaratan ikan pesisir.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Selangor",
    region: "Tengah",
    category: "Negeri",
    coastalHub: "Sekinchan, Klang, Sabak Bernam",
    agroFocus: ["Padi", "Sayur", "Buah-buahan"],
    fisheryFocus: ["Udang", "Ketam", "Ikan pantai"],
    recommendedCrop: "Padi",
    marketHub: "Pasar Borong Selayang / Klang",
    mainRisk: "Banjir kilat dan pencemaran air",
    pilotUseCase: "Harga borong Selayang dan amaran banjir sawah.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "Terengganu",
    region: "Pantai Timur",
    category: "Negeri",
    coastalHub: "Kuala Besut, Dungun, Kemaman",
    agroFocus: ["Kenaf", "Kelapa", "Sayur"],
    fisheryFocus: ["Tongkol", "Sotong", "Kembung"],
    recommendedCrop: "Kenaf",
    marketHub: "Kuala Terengganu / Kuala Besut",
    mainRisk: "Monsun timur laut dan ombak tinggi",
    pilotUseCase: "Amaran laut dan zon ikan untuk bot pesisir.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "WP Kuala Lumpur",
    region: "Tengah",
    category: "Wilayah Persekutuan",
    coastalHub: "Tiada kawasan laut langsung",
    agroFocus: ["Pertanian bandar", "Hidroponik", "Herba"],
    fisheryFocus: ["Pasaran ikan borong", "Rantaian bekalan", "Cold chain"],
    recommendedCrop: "Hidroponik sayur daun",
    marketHub: "Pasar Borong Kuala Lumpur / Selayang",
    mainRisk: "Harga input dan ruang tanaman terhad",
    pilotUseCase: "Dashboard permintaan bandar dan bekalan pasar borong.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "WP Labuan",
    region: "Borneo",
    category: "Wilayah Persekutuan",
    coastalHub: "Labuan",
    agroFocus: ["Pertanian bandar", "Sayur", "Akuaponik"],
    fisheryFocus: ["Ikan laut", "Udang", "Sotong"],
    recommendedCrop: "Akuaponik sayur",
    marketHub: "Pasar Labuan / jeti pendaratan",
    mainRisk: "Cuaca laut dan pergantungan logistik pulau",
    pilotUseCase: "Amaran laut dan bekalan makanan pulau.",
    source: sourceRefs.nationalCoverage,
  },
  {
    name: "WP Putrajaya",
    region: "Tengah",
    category: "Wilayah Persekutuan",
    coastalHub: "Tiada kawasan laut langsung",
    agroFocus: ["Pertanian bandar", "Landskap makanan", "Hidroponik"],
    fisheryFocus: ["Akuaponik", "Tasik rekreasi", "Rantaian bekalan"],
    recommendedCrop: "Herba dan sayur hidroponik",
    marketHub: "Putrajaya / hub bekalan Lembah Klang",
    mainRisk: "Ruang tanaman dan kos operasi bandar",
    pilotUseCase: "Pilot pertanian bandar dan dashboard kementerian.",
    source: sourceRefs.nationalCoverage,
  },
];

export const dataSources = [
  {
    name: "OpenWeather",
    use: "Cuaca realtime, angin, hujan dan ramalan 7 hari",
    phase: "MVP",
    url: "https://openweathermap.org/api",
  },
  {
    name: "NOAA Ocean Data",
    use: "Suhu permukaan laut dan indikator zon ikan",
    phase: "MVP",
    url: "https://www.noaa.gov",
  },
  {
    name: "FAMA / LKIM",
    use: "Harga hasil tani dan ikan semasa",
    phase: "MVP",
    url: "https://hqportal.fama.gov.my",
  },
  {
    name: "DOA / MARDI",
    use: "Panduan tanaman, tanah, penyakit dan musim",
    phase: "Fasa 2",
    url: "https://www.doa.gov.my",
  },
  {
    name: "Sentinel / NASA OceanColor",
    use: "NDVI, chlorophyll, kelembapan dan data satelit AI",
    phase: "Fasa 2",
    url: "https://oceancolor.gsfc.nasa.gov",
  },
];
