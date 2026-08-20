'use client';

import React from 'react';
import { HelpCircle, CheckCircle2, ShieldCheck, Calendar, AlertTriangle, FileSpreadsheet, Tv } from 'lucide-react';

export const PanduanView: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
            <HelpCircle className="w-4 h-4" />
          </span>
          <h1 className="text-xl font-extrabold text-slate-900">
            Panduan Penggunaan Sistem Penjadwalan Multimedia
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Tata cara pemesanan ruang multimedia, pencegahan bentrok jadwal, dan pengelolaan data sekolah.
        </p>
      </div>

      {/* Guide Steps */}
      <div className="space-y-4 text-xs">
        
        {/* Step 1 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-start gap-4">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-extrabold shrink-0">
            1
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Alur Cepat Pemesanan Ruang Multimedia
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Buka menu <strong>Buat Jadwal</strong> atau klik slot kosong pada <strong>Jadwal Mingguan</strong>. Pilih Hari & Tanggal &rarr; Pilih Jam Pembelajaran Ke (1 s/d 8) &rarr; Pilih Nama Guru dari database &rarr; Mata Pelajaran akan terisi otomatis &rarr; Pilih Kelas (SMP/SMA) &rarr; Masukkan Keterangan &rarr; Klik Simpan.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-start gap-4">
          <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center font-extrabold shrink-0">
            2
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Sistem Pencegahan Bentrok Jadwal (Anti-Collision)
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Sistem secara otomatis memeriksa kombinasi <code>Tanggal + Jam Pembelajaran Ke</code>. Jika ruangan sudah terisi pada jam tersebut, sistem akan menolak penyimpanan, menampilkan nama guru & kelas yang sudah memesan, serta memberikan tombol rekomendasi jam kosong lainnya di hari tersebut.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-start gap-4">
          <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-extrabold shrink-0">
            3
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Format 8 Jam Pembelajaran (Senin s/d Sabtu)
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Sesuai standar operasional sekolah, sistem menggunakan format <strong>Jam ke-1 sampai Jam ke-8</strong> dari hari <strong>Senin sampai Sabtu</strong>.
            </p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-start gap-4">
          <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center font-extrabold shrink-0">
            4
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Layar TV Display Kios
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Gunakan menu <strong>Layar TV Display</strong> untuk dipasang pada monitor TV di pintu masuk laboratorium atau lobi sekolah. Tampilan berukuran besar dengan kontras tinggi dan jam digital real-time sehingga mudah dibaca dari kejauhan.
            </p>
          </div>
        </div>

        {/* Step 5 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-start gap-4">
          <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-extrabold shrink-0">
            5
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Laporan Bulanan & Tanda Tangan Resmi
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Menu <strong>Laporan Bulanan</strong> dilengkapi Kop Surat resmi SMA - SMP IT Albashiroh Turen, ringkasan guru/mapel teraktif, dan area tanda tangan Kepala Sekolah serta Penanggung Jawab Lab yang siap dicetak ke PDF/kertas A4.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
