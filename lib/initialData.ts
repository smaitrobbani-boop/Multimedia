import { Guru, Kelas, MataPelajaran, JadwalMultimedia, AppSettings } from '@/types/schedule';
import { getTodayDateString, getDatesOfWeek, getHariFromDate } from './dateUtils';

export const INITIAL_APP_SETTINGS: AppSettings = {
  namaSekolah: 'SMA - SMP IT ALBASHIROH TUREN',
  subNamaSekolah: 'Yayasan Pendidikan Islam Albashiroh Turen Malang',
  alamatSekolah: 'Jl. Panglima Sudirman No. 45, Turen, Kabupaten Malang, Jawa Timur',
  teleponSekolah: '(0341) 824556 / 0812-3456-7890',
  namaKepalaSekolah: 'H. Muhammad Arifin, M.Pd.I',
  nipKepalaSekolah: '197508152002121004',
  namaPenanggungJawabLab: 'Ustadz Ahmad Fauzi, S.Kom',
  nipPenanggungJawabLab: '198804202015031002',
  kapasitasRuangan: 40,
  fasilitasLab: [
    'Proyektor Interaktif 4K & Sound System',
    '36 Unit Komputer PC Siswa All-in-One Core i5',
    '1 Unit PC Master Guru & Smart Podium',
    'High Speed WiFi 100 Mbps Dedicated',
    'Air Conditioner (AC) 2 PK x 2 Unit',
    'Smart TV 65 Inch untuk Monitoring Jadwal',
  ],
};

export const INITIAL_GURU: Guru[] = [
  {
    id_guru: 'GUR-001',
    nama_guru: 'Ust. Ahmad Fauzi, S.Kom',
    nip: '198804202015031002',
    mata_pelajaran: 'Informatika & Multimedia',
    nomor_whatsapp: '081234567801',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-002',
    nama_guru: 'Usth. Siti Rahmawati, S.Pd',
    nip: '199002142016042003',
    mata_pelajaran: 'Bahasa Inggris',
    nomor_whatsapp: '081234567802',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-003',
    nama_guru: 'Ust. Budi Santoso, M.Pd',
    nip: '198506122010011005',
    mata_pelajaran: 'Matematika',
    nomor_whatsapp: '081234567803',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-004',
    nama_guru: 'Usth. Nurul Hidayah, S.Si',
    nip: '199208252018022001',
    mata_pelajaran: 'IPA / Fisika',
    nomor_whatsapp: '081234567804',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-005',
    nama_guru: 'Ust. Abdul Rauf, Lc., M.H',
    nip: '198211032008011007',
    mata_pelajaran: 'Bahasa Arab & PAI',
    nomor_whatsapp: '081234567805',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-006',
    nama_guru: 'Usth. Dewi Kartika, S.Pd',
    nip: '199403192019032006',
    mata_pelajaran: 'Bahasa Indonesia',
    nomor_whatsapp: '081234567806',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-007',
    nama_guru: 'Ust. Hendra Wijaya, S.Pd.Gr',
    nip: '198909102014021008',
    mata_pelajaran: 'Biologi Digital',
    nomor_whatsapp: '081234567807',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-008',
    nama_guru: 'Ust. Rizky Pratama, S.Sn',
    nip: '199512012020011009',
    mata_pelajaran: 'Desain Grafis & Audio Visual',
    nomor_whatsapp: '081234567808',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-009',
    nama_guru: 'Usth. Fatimah Az-Zahra, S.Sos',
    nip: '199107182017052002',
    mata_pelajaran: 'Sosiologi & Sejarah',
    nomor_whatsapp: '081234567809',
    status: 'Aktif',
  },
  {
    id_guru: 'GUR-010',
    nama_guru: 'Ust. Farhan Maulana, S.T',
    nip: '199305052019011004',
    mata_pelajaran: 'Robotik & Rekayasa Perangkat Lunak',
    nomor_whatsapp: '081234567810',
    status: 'Aktif',
  },
];

export const INITIAL_KELAS: Kelas[] = [
  { id_kelas: 'KLS-01', nama_kelas: 'VII A', tingkat: 'SMP' },
  { id_kelas: 'KLS-02', nama_kelas: 'VII B', tingkat: 'SMP' },
  { id_kelas: 'KLS-03', nama_kelas: 'VII C', tingkat: 'SMP' },
  { id_kelas: 'KLS-04', nama_kelas: 'VIII A', tingkat: 'SMP' },
  { id_kelas: 'KLS-05', nama_kelas: 'VIII B', tingkat: 'SMP' },
  { id_kelas: 'KLS-06', nama_kelas: 'VIII C', tingkat: 'SMP' },
  { id_kelas: 'KLS-07', nama_kelas: 'IX A', tingkat: 'SMP' },
  { id_kelas: 'KLS-08', nama_kelas: 'IX B', tingkat: 'SMP' },
  { id_kelas: 'KLS-09', nama_kelas: 'IX C', tingkat: 'SMP' },
  { id_kelas: 'KLS-10', nama_kelas: 'X A', tingkat: 'SMA' },
  { id_kelas: 'KLS-11', nama_kelas: 'X B', tingkat: 'SMA' },
  { id_kelas: 'KLS-12', nama_kelas: 'XI MIPA', tingkat: 'SMA' },
  { id_kelas: 'KLS-13', nama_kelas: 'XI IPS', tingkat: 'SMA' },
  { id_kelas: 'KLS-14', nama_kelas: 'XII MIPA', tingkat: 'SMA' },
  { id_kelas: 'KLS-15', nama_kelas: 'XII IPS', tingkat: 'SMA' },
];

export const INITIAL_MAPEL: MataPelajaran[] = [
  { id_mapel: 'MP-01', nama_mapel: 'Informatika & Multimedia', kode: 'INF' },
  { id_mapel: 'MP-02', nama_mapel: 'Bahasa Inggris', kode: 'ENG' },
  { id_mapel: 'MP-03', nama_mapel: 'Matematika', kode: 'MTK' },
  { id_mapel: 'MP-04', nama_mapel: 'IPA / Fisika', kode: 'IPA' },
  { id_mapel: 'MP-05', nama_mapel: 'Bahasa Arab & PAI', kode: 'ARB' },
  { id_mapel: 'MP-06', nama_mapel: 'Bahasa Indonesia', kode: 'IND' },
  { id_mapel: 'MP-07', nama_mapel: 'Biologi Digital', kode: 'BIO' },
  { id_mapel: 'MP-08', nama_mapel: 'Desain Grafis & Audio Visual', kode: 'DKV' },
  { id_mapel: 'MP-09', nama_mapel: 'Sosiologi & Sejarah', kode: 'SOS' },
  { id_mapel: 'MP-10', nama_mapel: 'Robotik & Rekayasa Perangkat Lunak', kode: 'ROB' },
  { id_mapel: 'MP-11', nama_mapel: 'Bimbingan Konseling Digital', kode: 'BK' },
];

export function generateInitialJadwal(): JadwalMultimedia[] {
  const currentWeek = getDatesOfWeek();
  const schedules: JadwalMultimedia[] = [];

  // Helper to get date of day in current week
  const getDateOfDay = (hari: string) => {
    const found = currentWeek.find((d) => d.hari === hari);
    return found ? found.tanggal : getTodayDateString();
  };

  // Sample schedule entries for the week
  const samples = [
    {
      hari: 'Senin',
      jam_ke: 'Jam ke-1' as const,
      guru: INITIAL_GURU[0], // Ust Ahmad Fauzi
      mapel: INITIAL_MAPEL[0], // Informatika
      kelas: INITIAL_KELAS[9], // X A
      keterangan: 'Pengenalan Algoritma & Praktikum Pemrograman Dasar',
      status: 'Selesai' as const,
    },
    {
      hari: 'Senin',
      jam_ke: 'Jam ke-2' as const,
      guru: INITIAL_GURU[0], // Ust Ahmad Fauzi
      mapel: INITIAL_MAPEL[0], // Informatika
      kelas: INITIAL_KELAS[9], // X A
      keterangan: 'Lanjutan Praktik Lab Pemrograman Web',
      status: 'Selesai' as const,
    },
    {
      hari: 'Senin',
      jam_ke: 'Jam ke-3' as const,
      guru: INITIAL_GURU[1], // Usth Siti Rahmawati
      mapel: INITIAL_MAPEL[1], // Bahasa Inggris
      kelas: INITIAL_KELAS[3], // VIII A
      keterangan: 'Listening Section & Video Presentation Test',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Senin',
      jam_ke: 'Jam ke-5' as const,
      guru: INITIAL_GURU[4], // Ust Abdul Rauf
      mapel: INITIAL_MAPEL[4], // Bahasa Arab
      kelas: INITIAL_KELAS[11], // XI MIPA
      keterangan: 'Menyimak Video Dialog Percakapan Bahasa Arab Modern',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Selasa',
      jam_ke: 'Jam ke-1' as const,
      guru: INITIAL_GURU[3], // Usth Nurul Hidayah
      mapel: INITIAL_MAPEL[3], // IPA / Fisika
      kelas: INITIAL_KELAS[6], // IX A
      keterangan: 'Simulasi Virtual Laboratorium Fisika Gaya Magnet',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Selasa',
      jam_ke: 'Jam ke-2' as const,
      guru: INITIAL_GURU[3], // Usth Nurul Hidayah
      mapel: INITIAL_MAPEL[3], // IPA / Fisika
      kelas: INITIAL_KELAS[6], // IX A
      keterangan: 'Pengambilan Data Eksperimen PhET Simulation',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Selasa',
      jam_ke: 'Jam ke-4' as const,
      guru: INITIAL_GURU[7], // Ust Rizky Pratama
      mapel: INITIAL_MAPEL[7], // Desain Grafis
      kelas: INITIAL_KELAS[12], // XI IPS
      keterangan: 'Praktik Editing Poster Dakwah & Flyer Sekolah di Canva/Photoshop',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Rabu',
      jam_ke: 'Jam ke-2' as const,
      guru: INITIAL_GURU[2], // Ust Budi Santoso
      mapel: INITIAL_MAPEL[2], // Matematika
      kelas: INITIAL_KELAS[13], // XII MIPA
      keterangan: 'Visualisasi Grafik Fungsi Trigonometri Berbantuan GeoGebra',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Rabu',
      jam_ke: 'Jam ke-3' as const,
      guru: INITIAL_GURU[2], // Ust Budi Santoso
      mapel: INITIAL_MAPEL[2], // Matematika
      kelas: INITIAL_KELAS[13], // XII MIPA
      keterangan: 'Latihan Soal Ujian Komputer CBT',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Rabu',
      jam_ke: 'Jam ke-6' as const,
      guru: INITIAL_GURU[5], // Usth Dewi Kartika
      mapel: INITIAL_MAPEL[5], // Bahasa Indonesia
      kelas: INITIAL_KELAS[0], // VII A
      keterangan: 'Menonton Film Dokumenter & Analisis Struktur Teks Narasi',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Kamis',
      jam_ke: 'Jam ke-1' as const,
      guru: INITIAL_GURU[9], // Ust Farhan Maulana
      mapel: INITIAL_MAPEL[9], // Robotik
      kelas: INITIAL_KELAS[10], // X B
      keterangan: 'Simulasi Arduino & Microcontroller via Tinkercad',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Kamis',
      jam_ke: 'Jam ke-2' as const,
      guru: INITIAL_GURU[9], // Ust Farhan Maulana
      mapel: INITIAL_MAPEL[9], // Robotik
      kelas: INITIAL_KELAS[10], // X B
      keterangan: 'Coding Sensor Ultrasonik pada Robot Line Follower',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Kamis',
      jam_ke: 'Jam ke-5' as const,
      guru: INITIAL_GURU[6], // Ust Hendra Wijaya
      mapel: INITIAL_MAPEL[6], // Biologi Digital
      kelas: INITIAL_KELAS[14], // XII IPS
      keterangan: 'Visualisasi 3D Anatomi Sel dan Genetika Manusia',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Jumat',
      jam_ke: 'Jam ke-1' as const,
      guru: INITIAL_GURU[4], // Ust Abdul Rauf
      mapel: INITIAL_MAPEL[4], // PAI
      kelas: INITIAL_KELAS[4], // VIII B
      keterangan: 'Kajian Multimedia Sejarah Peradaban Islam & Khilafah',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Jumat',
      jam_ke: 'Jam ke-2' as const,
      guru: INITIAL_GURU[4], // Ust Abdul Rauf
      mapel: INITIAL_MAPEL[4], // PAI
      kelas: INITIAL_KELAS[4], // VIII B
      keterangan: 'Kuis Interaktif Kahoot / Quizizz Materi Fiqih Ibadah',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Sabtu',
      jam_ke: 'Jam ke-1' as const,
      guru: INITIAL_GURU[7], // Ust Rizky Pratama
      mapel: INITIAL_MAPEL[7], // Desain Grafis
      kelas: INITIAL_KELAS[8], // IX C
      keterangan: 'Ekstrakurikuler Jurnalistik & Sinematografi Santri',
      status: 'Terjadwal' as const,
    },
    {
      hari: 'Sabtu',
      jam_ke: 'Jam ke-2' as const,
      guru: INITIAL_GURU[7], // Ust Rizky Pratama
      mapel: INITIAL_MAPEL[7], // Desain Grafis
      kelas: INITIAL_KELAS[8], // IX C
      keterangan: 'Produksi Konten Podcast Islami & Video Profil Sekolah',
      status: 'Terjadwal' as const,
    },
  ];

  let idCounter = 1;
  for (const s of samples) {
    const tanggal = getDateOfDay(s.hari);
    schedules.push({
      id_jadwal: `JAD-${String(idCounter).padStart(4, '0')}`,
      tanggal: tanggal,
      hari: s.hari as any,
      jam_ke: s.jam_ke,
      id_guru: s.guru.id_guru,
      nama_guru: s.guru.nama_guru,
      id_mapel: s.mapel.id_mapel,
      nama_mapel: s.mapel.nama_mapel,
      id_kelas: s.kelas.id_kelas,
      nama_kelas: s.kelas.nama_kelas,
      keterangan: s.keterangan,
      status: s.status,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      created_by: 'Administrator',
    });
    idCounter++;
  }

  return schedules;
}
