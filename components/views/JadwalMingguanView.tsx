'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  User,
  BookOpen,
  GraduationCap,
  PlusCircle,
  Sparkles,
  Info,
  CheckCircle,
  XCircle,
  Trash2,
  Edit,
  X,
} from 'lucide-react';
import { DAFTAR_JAM, JamKe, Hari, JadwalMultimedia, StatusJadwal } from '@/types/schedule';
import { getDatesOfWeek, formatTanggalIndo, getTodayDateString } from '@/lib/dateUtils';

export const JadwalMingguanView: React.FC = () => {
  const {
    jadwalList,
    setActiveTab,
    setPreFillData,
    updateStatusJadwal,
    deleteJadwal,
    isAdmin,
    showToast,
  } = useApp();

  const [referenceDate, setReferenceDate] = useState<string>(getTodayDateString());
  const [selectedJadwalDetail, setSelectedJadwalDetail] = useState<JadwalMultimedia | null>(null);

  const daysOfWeek = getDatesOfWeek(referenceDate);
  const startDay = daysOfWeek[0];
  const endDay = daysOfWeek[5];

  // Week navigation
  const handlePrevWeek = () => {
    const d = new Date(referenceDate + 'T00:00:00');
    d.setDate(d.getDate() - 7);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    setReferenceDate(`${year}-${month}-${day}`);
  };

  const handleNextWeek = () => {
    const d = new Date(referenceDate + 'T00:00:00');
    d.setDate(d.getDate() + 7);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    setReferenceDate(`${year}-${month}-${day}`);
  };

  const handleCurrentWeek = () => {
    setReferenceDate(getTodayDateString());
  };

  // Cell click handlers
  const handleCellClick = (hariObj: { hari: Hari; tanggal: string }, jam: JamKe) => {
    const existing = jadwalList.find(
      (j) => j.tanggal === hariObj.tanggal && j.jam_ke === jam && j.status !== 'Dibatalkan'
    );

    if (existing) {
      setSelectedJadwalDetail(existing);
    } else {
      // Empty slot -> Quick book!
      setPreFillData({
        tanggal: hariObj.tanggal,
        jam_ke: jam,
      });
      setActiveTab('buat-jadwal');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Week Controller */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
              <Calendar className="w-4 h-4" />
            </span>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Jadwal Mingguan Ruang Multimedia
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Periode: <strong>{formatTanggalIndo(startDay.tanggal, true)}</strong> s/d{' '}
            <strong>{formatTanggalIndo(endDay.tanggal, true)}</strong>
          </p>
        </div>

        {/* Week Switcher Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handlePrevWeek}
            className="p-2 border border-slate-200 hover:bg-slate-100 rounded-xl text-slate-700 transition-colors"
            title="Minggu Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={handleCurrentWeek}
            className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl text-xs font-bold transition-colors"
          >
            Minggu Ini
          </button>

          <button
            onClick={handleNextWeek}
            className="p-2 border border-slate-200 hover:bg-slate-100 rounded-xl text-slate-700 transition-colors"
            title="Minggu Berikutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <input
            type="date"
            value={referenceDate}
            onChange={(e) => setReferenceDate(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800"
          />
        </div>
      </div>

      {/* Legend & Guide */}
      <div className="flex flex-wrap items-center gap-4 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 px-4 text-slate-600">
        <span className="font-semibold text-slate-800">Keterangan:</span>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-emerald-50 border border-emerald-300" />
          <span>Tersedia (Klik untuk booking)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-teal-600" />
          <span className="text-slate-800 font-medium">Terjadwal</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-slate-300" />
          <span>Selesai Digunakan</span>
        </div>
      </div>

      {/* 6x8 Interactive Weekly Matrix */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[850px]">
            <thead>
              <tr className="bg-slate-800 text-white text-xs">
                <th className="py-3 px-3 w-28 text-center font-bold border-r border-slate-700">
                  Jam Ke
                </th>
                {daysOfWeek.map((d) => {
                  const isToday = d.tanggal === getTodayDateString();
                  return (
                    <th
                      key={d.hari}
                      className={`py-3 px-3 text-center border-r border-slate-700 last:border-r-0 ${
                        isToday ? 'bg-emerald-700 text-white font-extrabold' : ''
                      }`}
                    >
                      <div className="font-extrabold text-sm">{d.hari}</div>
                      <div className="text-[11px] font-normal opacity-90">{formatTanggalIndo(d.tanggal, false)}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {DAFTAR_JAM.map((jam) => (
                <tr key={jam} className="hover:bg-slate-50/50 transition-colors">
                  {/* Row Header: Period */}
                  <td className="py-3 px-3 font-extrabold text-slate-800 bg-slate-50 text-center border-r border-slate-200 whitespace-nowrap">
                    {jam}
                  </td>

                  {/* 6 Day Columns */}
                  {daysOfWeek.map((d) => {
                    const entry = jadwalList.find(
                      (j) => j.tanggal === d.tanggal && j.jam_ke === jam && j.status !== 'Dibatalkan'
                    );

                    if (!entry) {
                      return (
                        <td
                          key={d.hari}
                          onClick={() => handleCellClick(d, jam)}
                          className="py-2.5 px-2.5 border-r border-slate-200 last:border-r-0 text-center cursor-pointer hover:bg-emerald-50/70 transition-colors group"
                        >
                          <div className="py-3.5 px-2 rounded-xl border border-dashed border-slate-200 group-hover:border-emerald-400 flex flex-col items-center justify-center text-slate-400 group-hover:text-emerald-700">
                            <PlusCircle className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                            <span className="text-[10px] font-bold mt-1 text-slate-400 group-hover:text-emerald-700">
                              Tersedia
                            </span>
                          </div>
                        </td>
                      );
                    }

                    const isSelesai = entry.status === 'Selesai';

                    return (
                      <td
                        key={d.hari}
                        onClick={() => handleCellClick(d, jam)}
                        className="py-2 px-2 border-r border-slate-200 last:border-r-0 cursor-pointer"
                      >
                        <div
                          className={`p-2.5 rounded-xl border transition-all hover:scale-[1.02] shadow-2xs ${
                            isSelesai
                              ? 'bg-slate-100 border-slate-300 text-slate-600'
                              : 'bg-emerald-800 border-emerald-900 text-white shadow-emerald-900/10'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span
                              className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded truncate ${
                                isSelesai ? 'bg-slate-200 text-slate-700' : 'bg-emerald-700 text-emerald-100'
                              }`}
                            >
                              {entry.nama_kelas}
                            </span>
                            <span
                              className={`text-[8px] font-bold uppercase tracking-wider ${
                                isSelesai ? 'text-slate-500' : 'text-emerald-200'
                              }`}
                            >
                              {entry.status}
                            </span>
                          </div>

                          <p className={`font-bold text-xs line-clamp-1 ${isSelesai ? 'text-slate-800' : 'text-white'}`}>
                            {entry.nama_mapel}
                          </p>
                          <p className={`text-[10px] truncate mt-0.5 ${isSelesai ? 'text-slate-500' : 'text-emerald-100'}`}>
                            {entry.nama_guru.split(',')[0]}
                          </p>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Schedule Detail Modal */}
      {selectedJadwalDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in">
            <div className="bg-emerald-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-5 h-5 text-emerald-300" />
                <div>
                  <h3 className="font-bold text-sm">Rincian Penggunaan Ruangan</h3>
                  <p className="text-xs text-emerald-200">
                    {selectedJadwalDetail.id_jadwal} • {selectedJadwalDetail.hari},{' '}
                    {formatTanggalIndo(selectedJadwalDetail.tanggal, false)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedJadwalDetail(null)}
                className="text-emerald-200 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-500 block text-[11px]">Jam Pembelajaran:</span>
                  <span className="font-extrabold text-slate-800 text-sm">
                    {selectedJadwalDetail.jam_ke}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Status Saat Ini:</span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-md font-extrabold text-[11px] ${
                      selectedJadwalDetail.status === 'Selesai'
                        ? 'bg-slate-200 text-slate-800'
                        : selectedJadwalDetail.status === 'Dibatalkan'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {selectedJadwalDetail.status}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <User className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[11px]">Guru Pengajar:</span>
                    <span className="font-bold text-slate-900">{selectedJadwalDetail.nama_guru}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[11px]">Mata Pelajaran:</span>
                    <span className="font-bold text-slate-900">{selectedJadwalDetail.nama_mapel}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[11px]">Kelas:</span>
                    <span className="font-bold text-slate-900">{selectedJadwalDetail.nama_kelas}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[11px]">Keperluan / Keterangan:</span>
                    <p className="text-slate-700 italic bg-slate-50 p-2.5 rounded-lg border border-slate-100 mt-1">
                      {selectedJadwalDetail.keterangan || 'Tidak ada catatan khusus.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Update Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {selectedJadwalDetail.status !== 'Selesai' && (
                    <button
                      onClick={() => {
                        updateStatusJadwal(selectedJadwalDetail.id_jadwal, 'Selesai');
                        setSelectedJadwalDetail(null);
                      }}
                      className="px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white rounded-lg font-bold flex items-center gap-1"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Tandai Selesai</span>
                    </button>
                  )}

                  {selectedJadwalDetail.status !== 'Dibatalkan' && (
                    <button
                      onClick={() => {
                        updateStatusJadwal(selectedJadwalDetail.id_jadwal, 'Dibatalkan');
                        setSelectedJadwalDetail(null);
                      }}
                      className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg font-bold flex items-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Batalkan</span>
                    </button>
                  )}
                </div>

                <button
                  onClick={() => {
                    deleteJadwal(selectedJadwalDetail.id_jadwal);
                    setSelectedJadwalDetail(null);
                  }}
                  className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg font-bold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
