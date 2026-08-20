'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Calendar,
  Clock,
  User,
  BookOpen,
  GraduationCap,
  PlusCircle,
  CheckCircle,
  XCircle,
  Trash2,
  Tv,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { DAFTAR_JAM, JamKe } from '@/types/schedule';
import { getTodayDateString, formatTanggalIndo, getHariFromDate } from '@/lib/dateUtils';

export const JadwalHariIniView: React.FC = () => {
  const {
    jadwalList,
    setActiveTab,
    setPreFillData,
    updateStatusJadwal,
    deleteJadwal,
    appSettings,
  } = useApp();

  const [selectedDate, setSelectedDate] = useState<string>(getTodayDateString());
  const formattedSelectedDate = formatTanggalIndo(selectedDate, true);
  const selectedHari = getHariFromDate(selectedDate);

  const daySchedules = jadwalList.filter(
    (j) => j.tanggal === selectedDate && j.status !== 'Dibatalkan'
  );

  const availableCount = 8 - daySchedules.length;

  const handleBookSlot = (jam: JamKe) => {
    setPreFillData({
      tanggal: selectedDate,
      jam_ke: jam,
    });
    setActiveTab('buat-jadwal');
  };

  return (
    <div className="space-y-6">
      {/* Header with Date Picker */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
              <Calendar className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-extrabold text-slate-900">
              Jadwal Penggunaan Harian
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Menampilkan status 8 jam pembelajaran pada {formattedSelectedDate}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">Pilih Tanggal:</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <button
            onClick={() => setSelectedDate(getTodayDateString())}
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
          >
            Hari Ini
          </button>

          <button
            onClick={() => setActiveTab('layar-tv')}
            className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Tv className="w-3.5 h-3.5 text-emerald-400" />
            <span>Mode TV</span>
          </button>
        </div>
      </div>

      {/* Day Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-2xl">
          <span className="text-xs text-slate-500 font-semibold">Total Jam Terjadwal</span>
          <div className="mt-2 text-2xl font-black text-emerald-800">{daySchedules.length} / 8</div>
          <p className="text-[11px] text-slate-500 mt-1">Sesi pembelajaran aktif</p>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl">
          <span className="text-xs text-slate-500 font-semibold">Jam Tersedia (Kosong)</span>
          <div className="mt-2 text-2xl font-black text-teal-700">{availableCount} Jam</div>
          <p className="text-[11px] text-slate-500 mt-1">Dapat langsung dipesan guru</p>
        </div>

        <div className="bg-emerald-800 text-white p-4 rounded-2xl flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-200">Ruangan Multimedia</span>
            <p className="text-sm font-extrabold mt-1">Kapasitas {appSettings.kapasitasRuangan} Siswa</p>
          </div>
          <button
            onClick={() => handleBookSlot('Jam ke-1')}
            className="mt-2 px-3 py-1.5 bg-white text-emerald-900 rounded-lg text-xs font-bold hover:bg-emerald-50 transition-colors flex items-center justify-between"
          >
            <span>+ Buat Jadwal Baru</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 8 Period List Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Daftar Jam Pembelajaran ({selectedHari})
            </h2>
            <p className="text-xs text-slate-500">Format sistem: Jam ke-1 sampai Jam ke-8</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-600 uppercase text-[10px] tracking-wider border-b border-slate-200 font-bold">
                <th className="py-3.5 px-4 w-28">Jam Ke</th>
                <th className="py-3.5 px-4 w-28">Status</th>
                <th className="py-3.5 px-4">Nama Guru</th>
                <th className="py-3.5 px-4">Mata Pelajaran</th>
                <th className="py-3.5 px-4">Kelas</th>
                <th className="py-3.5 px-4">Keperluan / Keterangan</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DAFTAR_JAM.map((jam) => {
                const entry = daySchedules.find((j) => j.jam_ke === jam);
                const isAvailable = !entry;

                return (
                  <tr
                    key={jam}
                    className={`hover:bg-slate-50 transition-colors ${
                      !isAvailable ? 'bg-teal-50/30' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-900">{jam}</td>
                    <td className="py-3.5 px-4">
                      {isAvailable ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          Tersedia
                        </span>
                      ) : entry.status === 'Selesai' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700">
                          Selesai
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-900">
                          Terjadwal
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">
                      {entry ? entry.nama_guru : <span className="text-slate-400 font-normal italic">- Belum Digunakan -</span>}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {entry ? entry.nama_mapel : <span className="text-slate-400">-</span>}
                    </td>
                    <td className="py-3.5 px-4">
                      {entry ? (
                        <span className="font-extrabold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                          {entry.nama_kelas}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate">
                      {entry ? entry.keterangan || 'Pembelajaran Multimedia' : '-'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {isAvailable ? (
                        <button
                          onClick={() => handleBookSlot(jam)}
                          className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-[11px] transition-colors shadow-2xs"
                        >
                          Pesan Slot
                        </button>
                      ) : (
                        <div className="flex items-center justify-end gap-1.5">
                          {entry.status !== 'Selesai' && (
                            <button
                              onClick={() => updateStatusJadwal(entry.id_jadwal, 'Selesai')}
                              className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-slate-100 rounded-md"
                              title="Tandai Selesai"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteJadwal(entry.id_jadwal)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md"
                            title="Hapus Jadwal"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
