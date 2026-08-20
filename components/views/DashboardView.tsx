'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Users,
  CalendarCheck2,
  CalendarDays,
  CheckCircle2,
  Clock,
  PlusCircle,
  Tv,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  MonitorCheck,
  BookOpen,
  GraduationCap,
  Calendar,
} from 'lucide-react';
import { DAFTAR_JAM, JamKe, JadwalMultimedia } from '@/types/schedule';
import { formatTanggalIndo, getTodayDateString, getDatesOfWeek } from '@/lib/dateUtils';

export const DashboardView: React.FC = () => {
  const {
    guruList,
    jadwalList,
    setActiveTab,
    setPreFillData,
    appSettings,
    checkConflict,
    getAvailablePeriods,
  } = useApp();

  const todayStr = getTodayDateString();
  const formattedToday = formatTanggalIndo(todayStr, true);

  // Filter schedules
  const todaySchedules = jadwalList.filter(
    (j) => j.tanggal === todayStr && j.status !== 'Dibatalkan'
  );

  const currentWeekDates = getDatesOfWeek(todayStr).map((d) => d.tanggal);
  const weekSchedules = jadwalList.filter(
    (j) => currentWeekDates.includes(j.tanggal) && j.status !== 'Dibatalkan'
  );

  const currentMonth = todayStr.substring(0, 7); // YYYY-MM
  const monthSchedules = jadwalList.filter(
    (j) => j.tanggal.startsWith(currentMonth) && j.status !== 'Dibatalkan'
  );

  const availableToday = getAvailablePeriods(todayStr);

  // Determine current active session (sample simulation based on current periods)
  const activeNowSchedule = todaySchedules.find((j) => j.status === 'Terjadwal');

  // Quick book helper
  const handleQuickBook = (jam: JamKe) => {
    setPreFillData({
      tanggal: todayStr,
      jam_ke: jam,
    });
    setActiveTab('buat-jadwal');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-emerald-500/5 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/50 text-emerald-200 text-xs font-semibold border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sistem Manajemen Lab Multimedia Terpadu</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
              Selamat Datang di Portal Penjadwalan
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Pantau ketersediaan, kelola reservasi ruangan, dan pastikan proses belajar mengajar di
              Ruang Multimedia {appSettings.namaSekolah} berjalan tertib tanpa bentrok.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setPreFillData({ tanggal: todayStr });
                setActiveTab('buat-jadwal');
              }}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center gap-2 hover:scale-[1.02]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Pesan Jadwal Baru</span>
            </button>
            <button
              onClick={() => setActiveTab('layar-tv')}
              className="px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-emerald-200 border border-emerald-500/30 text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center gap-2"
            >
              <Tv className="w-4 h-4" />
              <span>Buka Tampilan TV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Room Status Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <MonitorCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Status Operasional Ruang Multimedia</h2>
              <p className="text-xs text-slate-500">
                {formattedToday} • Kapasitas: {appSettings.kapasitasRuangan} Komputer Siswa
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status Hari Ini:</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {todaySchedules.length} Sesi Terjadwal
            </span>
          </div>
        </div>

        {/* 8 Period Quick Visual Bar */}
        <div className="mt-4">
          <div className="text-xs font-semibold text-slate-600 mb-2 flex items-center justify-between">
            <span>Ketersediaan 8 Jam Pembelajaran Hari Ini:</span>
            <span className="text-emerald-700 font-bold">
              {availableToday.length} dari 8 Jam Masih Tersedia
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {DAFTAR_JAM.map((jam) => {
              const booked = todaySchedules.find((j) => j.jam_ke === jam);
              const isAvailable = !booked;

              return (
                <div
                  key={jam}
                  onClick={() => {
                    if (isAvailable) {
                      handleQuickBook(jam);
                    }
                  }}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    isAvailable
                      ? 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300'
                      : booked.status === 'Selesai'
                      ? 'bg-slate-100 border-slate-300 text-slate-600'
                      : 'bg-teal-50 border-teal-300 text-teal-900'
                  }`}
                >
                  <span className="text-[11px] font-extrabold block text-slate-700">{jam}</span>
                  {isAvailable ? (
                    <span className="inline-block mt-1 text-[10px] font-bold text-emerald-800 bg-emerald-200/80 px-1.5 py-0.5 rounded">
                      + Tersedia
                    </span>
                  ) : (
                    <div className="mt-1">
                      <span className="inline-block text-[10px] font-bold text-teal-950 bg-teal-200 px-1.5 py-0.5 rounded truncate max-w-full">
                        {booked.nama_kelas}
                      </span>
                      <p className="text-[9px] text-slate-700 truncate mt-0.5">{booked.nama_guru.split(',')[0]}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Stat 1: Total Guru */}
        <div
          onClick={() => setActiveTab('data-guru')}
          className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Guru Terdaftar</span>
            <div className="p-2 rounded-xl bg-teal-50 text-teal-700 group-hover:bg-teal-100 transition-colors">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-slate-900">{guruList.length}</span>
            <span className="text-xs text-slate-500 ml-1">Ustadz/ah</span>
          </div>
          <p className="text-[11px] text-teal-700 font-medium mt-1">Database Guru Aktif &rarr;</p>
        </div>

        {/* Stat 2: Jadwal Hari Ini */}
        <div
          onClick={() => setActiveTab('jadwal-hari-ini')}
          className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Jadwal Hari Ini</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100 transition-colors">
              <CalendarDays className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-emerald-800">{todaySchedules.length}</span>
            <span className="text-xs text-slate-500 ml-1">Jam Terisi</span>
          </div>
          <p className="text-[11px] text-emerald-800 font-medium mt-1">Lihat detail hari ini &rarr;</p>
        </div>

        {/* Stat 3: Jadwal Minggu Ini */}
        <div
          onClick={() => setActiveTab('jadwal-mingguan')}
          className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Jadwal Minggu Ini</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700 group-hover:bg-blue-100 transition-colors">
              <CalendarCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-blue-900">{weekSchedules.length}</span>
            <span className="text-xs text-slate-500 ml-1">Sesi Pelajaran</span>
          </div>
          <p className="text-[11px] text-blue-800 font-medium mt-1">Grid Senin-Sabtu &rarr;</p>
        </div>

        {/* Stat 4: Penggunaan Bulan Ini */}
        <div
          onClick={() => setActiveTab('laporan-bulanan')}
          className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Penggunaan Bulan Ini</span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700 group-hover:bg-indigo-100 transition-colors">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-indigo-900">{monthSchedules.length}</span>
            <span className="text-xs text-slate-500 ml-1">Total Jam</span>
          </div>
          <p className="text-[11px] text-indigo-800 font-medium mt-1">Rekap Laporan Bulanan &rarr;</p>
        </div>

        {/* Stat 5: Jam Tersedia Hari Ini */}
        <div
          onClick={() => {
            setPreFillData({ tanggal: todayStr });
            setActiveTab('buat-jadwal');
          }}
          className="bg-emerald-800 text-white rounded-2xl p-4 shadow-sm hover:bg-emerald-900 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-200">Slot Kosong Hari Ini</span>
            <div className="p-2 rounded-xl bg-emerald-700 text-white">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-extrabold text-white">{availableToday.length}</span>
            <span className="text-xs text-emerald-200 ml-1">Jam Tersedia</span>
          </div>
          <p className="text-[11px] text-emerald-100 font-medium mt-1">+ Pesan slot kosong &rarr;</p>
        </div>
      </div>

      {/* Main Content Grid: Today Table & Quick Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Jadwal Hari Ini Table */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Tabel Jadwal Hari Ini ({formattedToday})
              </h2>
              <p className="text-xs text-slate-500">
                Rincian pemakaian ruang multimedia dari Jam ke-1 sampai Jam ke-8
              </p>
            </div>
            <button
              onClick={() => setActiveTab('jadwal-hari-ini')}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
            >
              <span>Lihat Detail</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/80 text-slate-600 uppercase text-[10px] tracking-wider border-b border-slate-200 font-bold">
                  <th className="py-3 px-4 w-24">Jam Ke</th>
                  <th className="py-3 px-4 w-28">Status</th>
                  <th className="py-3 px-4">Nama Guru</th>
                  <th className="py-3 px-4">Mata Pelajaran</th>
                  <th className="py-3 px-4">Kelas</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DAFTAR_JAM.map((jam) => {
                  const schedule = todaySchedules.find((j) => j.jam_ke === jam);
                  const isAvailable = !schedule;

                  return (
                    <tr
                      key={jam}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        !isAvailable ? 'bg-teal-50/30' : ''
                      }`}
                    >
                      <td className="py-3 px-4 font-bold text-slate-800">{jam}</td>
                      <td className="py-3 px-4">
                        {isAvailable ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            Tersedia
                          </span>
                        ) : schedule.status === 'Selesai' ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700">
                            Selesai
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800">
                            Digunakan
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-800">
                        {schedule ? schedule.nama_guru : <span className="text-slate-400 italic">- Kosong -</span>}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {schedule ? schedule.nama_mapel : <span className="text-slate-400">-</span>}
                      </td>
                      <td className="py-3 px-4">
                        {schedule ? (
                          <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                            {schedule.nama_kelas}
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {isAvailable ? (
                          <button
                            onClick={() => handleQuickBook(jam)}
                            className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold rounded-lg transition-colors shadow-2xs"
                          >
                            Pesan
                          </button>
                        ) : (
                          <button
                            onClick={() => setActiveTab('jadwal-hari-ini')}
                            className="text-[11px] text-slate-500 hover:text-slate-800 font-semibold"
                          >
                            Detail
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Quick Links & Facilities */}
        <div className="space-y-6">
          {/* Quick Action Box */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
              Aksi Cepat Sistem
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => {
                  setPreFillData({ tanggal: todayStr });
                  setActiveTab('buat-jadwal');
                }}
                className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <PlusCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Buat Jadwal Pemesanan</p>
                    <p className="text-[10px] text-slate-500">Validasi otomatis anti-bentrok</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 transition-colors" />
              </button>

              <button
                onClick={() => setActiveTab('jadwal-mingguan')}
                className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-200 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-teal-100 text-teal-800 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Grid Jadwal Mingguan</p>
                    <p className="text-[10px] text-slate-500">Senin s/d Sabtu 8 Jam Pelajaran</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 transition-colors" />
              </button>

              <button
                onClick={() => setActiveTab('laporan-bulanan')}
                className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-800 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Laporan & Statistik Bulanan</p>
                    <p className="text-[10px] text-slate-500">Cetak & unduh PDF/Excel</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 transition-colors" />
              </button>
            </div>
          </div>

          {/* School Lab Profile */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-xs">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" />
              Fasilitas Lab Multimedia
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-300">
              {appSettings.fasilitasLab.map((fasilitas, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <span className="text-[11px] leading-tight">{fasilitas}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-400">
              Penanggung Jawab: <strong className="text-white">{appSettings.namaPenanggungJawabLab}</strong>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
