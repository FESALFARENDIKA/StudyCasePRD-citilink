export const AIRPORTS = [
  { code: 'CGK', city: 'Jakarta', name: 'Soekarno-Hatta', province: 'Banten', popular: true },
  { code: 'HLP', city: 'Jakarta', name: 'Halim Perdanakusuma', province: 'DKI Jakarta', popular: true },
  { code: 'SUB', city: 'Surabaya', name: 'Juanda', province: 'Jawa Timur', popular: true },
  { code: 'DPS', city: 'Denpasar (Bali)', name: 'I Gusti Ngurah Rai', province: 'Bali', popular: true },
  { code: 'YIA', city: 'Yogyakarta', name: 'Yogyakarta International', province: 'DI Yogyakarta', popular: true },
  { code: 'UPG', city: 'Makassar', name: 'Sultan Hasanuddin', province: 'Sulawesi Selatan', popular: true },
  { code: 'KNO', city: 'Medan', name: 'Kualanamu', province: 'Sumatera Utara', popular: true },
  { code: 'BPN', city: 'Balikpapan', name: 'Sultan Aji Muhammad Sulaiman', province: 'Kalimantan Timur', popular: false },
  { code: 'PLM', city: 'Palembang', name: 'Sultan Mahmud Badaruddin II', province: 'Sumatera Selatan', popular: false },
  { code: 'PDG', city: 'Padang', name: 'Minangkabau', province: 'Sumatera Barat', popular: false },
  { code: 'LOP', city: 'Lombok', name: 'Zainuddin Abdul Madjid', province: 'NTB', popular: false },
  { code: 'SRG', city: 'Semarang', name: 'Jenderal Ahmad Yani', province: 'Jawa Tengah', popular: false },
  { code: 'SOC', city: 'Solo', name: 'Adi Soemarmo', province: 'Jawa Tengah', popular: false },
  { code: 'MLG', city: 'Malang', name: 'Abdul Rachman Saleh', province: 'Jawa Timur', popular: false },
];

export const SIMULATION_MODES = [
  {
    id: 'auto',
    label: 'Otomatis (Realistis)',
    shortDesc: 'Rute populer tersedia, rute jarang (mis. MLG–PDG) tidak ditemukan.',
    badge: 'Default',
  },
  {
    id: 'success_fast',
    label: 'Berhasil Normal',
    shortDesc: 'Proses pencarian selesai dalam ~2,5 detik dengan tahapan transparan.',
    badge: 'Berhasil',
  },
  {
    id: 'success_slow',
    label: 'Pencarian Lama → Berhasil',
    shortDesc: 'Simulasi proses ~6,5 detik (mengatasi masalah U1: tetap informatif saat lama).',
    badge: 'U1 Case',
  },
  {
    id: 'not_found',
    label: 'Jadwal Tidak Ditemukan',
    shortDesc: 'Pencarian selesai normal tanpa jadwal; dibedakan jelas dari kendala sistem.',
    badge: 'Kosong',
  },
  {
    id: 'error_once',
    label: 'Kendala → Pulih Saat Coba Lagi',
    shortDesc: 'Percobaan ke-1 mengalami kendala; klik "Coba Pencarian Kembali" akan berhasil.',
    badge: 'Pemulihan',
  },
  {
    id: 'error_persistent',
    label: 'Kendala Berulang',
    shortDesc: 'Menguji Risiko #3: gagal berulang dengan pesan jujur tanpa janji palsu.',
    badge: 'Risiko #3',
  },
];

// Helper to get YYYY-MM-DD offset from today
export function getOffsetDateString(daysFromToday) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function shiftDateString(dateStr, deltaDays) {
  if (!dateStr) return getOffsetDateString(deltaDays);
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + deltaDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const SHORT_DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const FULL_MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function formatDateShort(dateStr) {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${SHORT_DAYS[date.getDay()]}, ${d} ${SHORT_MONTHS[m - 1]} ${y}`;
}

export function formatDateFull(dateStr) {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${d} ${FULL_MONTHS[m - 1]} ${y}`;
}

export function formatIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getAirportByCode(code) {
  return AIRPORTS.find((a) => a.code === code) || null;
}

// Dynamic promo dates anchored around today so they remain valid during testing
export const PROMOS = [
  {
    id: 'PROMO-MHS-PP',
    title: 'Hemat Pulang Kampung Mahasiswa (PP)',
    code: 'PULKAMPUS10',
    discountLabel: 'Potongan hingga Rp120.000',
    validFrom: getOffsetDateString(0),
    validUntil: getOffsetDateString(45),
    tripTypes: ['roundtrip'],
    eligibleRoutes: ['CGK-SUB', 'SUB-CGK', 'CGK-YIA', 'YIA-CGK', 'CGK-MLG', 'MLG-CGK', 'SUB-UPG', 'UPG-SUB', 'CGK-SRG', 'SRG-CGK'],
    eligibleRoutesLabel: 'Jakarta (CGK) ↔ Surabaya, Yogyakarta, Malang, Semarang; Surabaya ↔ Makassar',
    terms: [
      'Berlaku khusus untuk pencarian dan pemesanan tiket Pulang-Pergi (PP).',
      'Berlaku untuk periode keberangkatan dan kepulangan dalam masa promo.',
      'Potongan berlaku pada kelas tarif tertentu selama kuota tersedia.',
      'Tidak dapat digabungkan dengan promo potongan harga lainnya.',
    ],
  },
  {
    id: 'PROMO-BALI-LOMBOK',
    title: 'Liburan Hemat Bali & Lombok',
    code: 'LIBURANDPS',
    discountLabel: 'Diskon 8% Tiket PP',
    validFrom: getOffsetDateString(3),
    validUntil: getOffsetDateString(60),
    tripTypes: ['roundtrip'],
    eligibleRoutes: ['CGK-DPS', 'DPS-CGK', 'SUB-DPS', 'DPS-SUB', 'CGK-LOP', 'LOP-CGK', 'SUB-LOP', 'LOP-SUB', 'YIA-DPS', 'DPS-YIA'],
    eligibleRoutesLabel: 'Jakarta, Surabaya, Yogyakarta ↔ Denpasar (Bali) & Lombok',
    terms: [
      'Berlaku untuk penerbangan Pulang-Pergi (PP) menuju atau dari Bali (DPS) dan Lombok (LOP).',
      'Tanggal keberangkatan minimal 3 hari dari hari ini.',
      'Hanya berlaku untuk penerbangan langsung (tanpa transit) Citilink.',
    ],
  },
  {
    id: 'PROMO-SUMATERA',
    title: 'Spesial Rute Jawa – Sumatera',
    code: 'SUMATERAHEMAT',
    discountLabel: 'Potongan Rp85.000',
    validFrom: getOffsetDateString(0),
    validUntil: getOffsetDateString(30),
    tripTypes: ['roundtrip', 'oneway'],
    eligibleRoutes: ['CGK-KNO', 'KNO-CGK', 'CGK-PLM', 'PLM-CGK', 'CGK-PDG', 'PDG-CGK', 'HLP-PLM', 'PLM-HLP'],
    eligibleRoutesLabel: 'Jakarta (CGK/HLP) ↔ Medan, Palembang, Padang',
    terms: [
      'Berlaku untuk perjalanan Pulang-Pergi maupun Sekali Jalan.',
      'Berlaku untuk periode keberangkatan 30 hari ke depan.',
      'Sudah termasuk bagasi kabin 7 kg dan bagasi terdaftar 20 kg.',
    ],
  },
  {
    id: 'PROMO-EARLYBIRD',
    title: 'Rencana Awal (Early Bird) Semua Rute',
    code: 'AWALHEMAT',
    discountLabel: 'Diskon 5% Semua Rute Domestik',
    validFrom: getOffsetDateString(14),
    validUntil: getOffsetDateString(90),
    tripTypes: ['roundtrip'],
    eligibleRoutes: 'ALL',
    eligibleRoutesLabel: 'Seluruh rute domestik Citilink',
    terms: [
      'Tanggal keberangkatan minimal 14 hari dari tanggal hari ini.',
      'Berlaku khusus perjalanan Pulang-Pergi (PP).',
      'Ketersediaan kursi promo mengikuti kuota pada masing-masing jadwal.',
    ],
  },
];

export function evaluatePromoEligibility(promo, searchParams) {
  const reasons = [];
  const { origin, destination, departDate, returnDate, tripType } = searchParams;

  if (!origin || !destination || !departDate) {
    return {
      eligible: false,
      reasons: ['Lengkapi rute dan tanggal pencarian terlebih dahulu untuk mengecek kesesuaian promo.'],
    };
  }

  if (!promo.tripTypes.includes(tripType)) {
    reasons.push('Promo ini hanya berlaku untuk perjalanan Pulang-Pergi (PP).');
  }

  const routeKey = `${origin}-${destination}`;
  if (promo.eligibleRoutes !== 'ALL' && !promo.eligibleRoutes.includes(routeKey)) {
    reasons.push(`Rute ${origin} → ${destination} tidak termasuk dalam daftar rute promo ini.`);
  }

  if (departDate < promo.validFrom || departDate > promo.validUntil) {
    reasons.push(
      `Tanggal keberangkatan (${formatDateShort(departDate)}) berada di luar periode berlaku promo (${formatDateShort(promo.validFrom)} – ${formatDateShort(promo.validUntil)}).`
    );
  }

  if (tripType === 'roundtrip' && returnDate && returnDate > promo.validUntil) {
    reasons.push(
      `Tanggal kepulangan (${formatDateShort(returnDate)}) melewati batas akhir periode promo (${formatDateShort(promo.validUntil)}).`
    );
  }

  return {
    eligible: reasons.length === 0,
    reasons,
  };
}

// Routes with intentionally sparse/unavailable schedules in 'auto' mode
const UNAVAILABLE_DIRECT_ROUTES = new Set([
  'MLG-PDG', 'PDG-MLG',
  'SOC-LOP', 'LOP-SOC',
  'MLG-PLM', 'PLM-MLG',
  'SRG-PDG', 'PDG-SRG',
  'MLG-BPN', 'BPN-MLG',
]);

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function addMinutes(timeStr, mins) {
  const [h, m] = timeStr.split(':').map(Number);
  const total = h * 60 + m + mins;
  const nh = Math.floor(total / 60) % 24;
  const nm = total % 60;
  return `${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`;
}

export function generateFlightsForRoute(origin, destination, dateStr) {
  const routeKey = `${origin}-${destination}`;
  const seed = hashString(`${routeKey}-${dateStr}`);

  // Duration between 70 and 155 minutes based on route pair
  const baseDuration = 75 + (hashString(routeKey) % 75);
  const basePrice = 690000 + (hashString(routeKey) % 14) * 55000;

  const templates = [
    { depart: '06:15', label: 'Pagi', priceMod: 0, seats: 9 },
    { depart: '10:40', label: 'Siang', priceMod: 75000, seats: 5 },
    { depart: '14:25', label: 'Sore', priceMod: 110000, seats: 12 },
    { depart: '18:50', label: 'Malam', priceMod: -35000, seats: 3 },
  ];

  // Pick 3 or 4 flights deterministically
  const count = seed % 2 === 0 ? 4 : 3;
  return templates.slice(0, count).map((tpl, idx) => {
    const flightNum = 610 + ((seed + idx * 37) % 340);
    const dur = baseDuration + (idx % 2 === 0 ? 0 : 10);
    const hours = Math.floor(dur / 60);
    const mins = dur % 60;
    const isTransit = dur > 140 && idx === 2;
    const price = Math.max(580000, basePrice + tpl.priceMod + ((seed + idx) % 3) * 25000);

    return {
      id: `${routeKey}-${dateStr}-${flightNum}`,
      flightNumber: `QG ${flightNum}`,
      aircraft: dur < 85 && (origin === 'MLG' || destination === 'MLG') ? 'ATR 72-600' : 'Airbus A320',
      origin,
      destination,
      date: dateStr,
      departTime: tpl.depart,
      arriveTime: addMinutes(tpl.depart, dur + (isTransit ? 55 : 0)),
      durationLabel: `${hours}j ${mins}m`,
      transitLabel: isTransit ? '1 Transit (CGK)' : 'Langsung',
      isDirect: !isTransit,
      baggage: '20 kg',
      cabinBaggage: '7 kg',
      price,
      seatsLeft: tpl.seats,
    };
  });
}

export function shouldAutoReturnNotFound(origin, destination, departDate) {
  const routeKey = `${origin}-${destination}`;
  if (UNAVAILABLE_DIRECT_ROUTES.has(routeKey)) return true;

  // Dates more than 180 days from today also return not found realistically
  const maxDate = getOffsetDateString(180);
  if (departDate > maxDate) return true;

  return false;
}
