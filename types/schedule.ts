export type Role = 'admin' | 'guru' | 'viewer';

export interface User {
  id: string;
  nama: string;
  username: string;
  role: Role;
  email?: string;
  id_guru?: string;
}

export interface Guru {
  id_guru: string;
  nama_guru: string;
  nip: string;
  mata_pelajaran: string;
  nomor_whatsapp?: string;
  status: 'Aktif' | 'Tidak Aktif';
}

export interface Kelas {
  id_kelas: string;
  nama_kelas: string;
  tingkat: 'SMP' | 'SMA';
}

export interface MataPelajaran {
  id_mapel: string;
  nama_mapel: string;
  kode?: string;
}

export type Hari = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';

export type JamKe =
  | 'Jam ke-1'
  | 'Jam ke-2'
  | 'Jam ke-3'
  | 'Jam ke-4'
  | 'Jam ke-5'
  | 'Jam ke-6'
  | 'Jam ke-7'
  | 'Jam ke-8';

export const DAFTAR_JAM: JamKe[] = [
  'Jam ke-1',
  'Jam ke-2',
  'Jam ke-3',
  'Jam ke-4',
  'Jam ke-5',
  'Jam ke-6',
  'Jam ke-7',
  'Jam ke-8',
];

export const DAFTAR_HARI: Hari[] = [
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

export type StatusJadwal = 'Tersedia' | 'Terjadwal' | 'Selesai' | 'Dibatalkan';

export interface JadwalMultimedia {
  id_jadwal: string;
  tanggal: string; // YYYY-MM-DD
  hari: Hari;
  jam_ke: JamKe;
  id_guru: string;
  nama_guru: string;
  id_mapel: string;
  nama_mapel: string;
  id_kelas: string;
  nama_kelas: string;
  keterangan: string;
  status: StatusJadwal;
  created_at: string;
  updated_at: string;
  created_by?: string;
}

export interface AppSettings {
  namaSekolah: string;
  subNamaSekolah: string;
  alamatSekolah: string;
  teleponSekolah: string;
  namaKepalaSekolah: string;
  nipKepalaSekolah: string;
  namaPenanggungJawabLab: string;
  nipPenanggungJawabLab: string;
  kapasitasRuangan: number;
  fasilitasLab: string[];
}
