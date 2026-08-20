'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Tv,
  Clock,
  Calendar,
  Maximize,
  Minimize,
  Sparkles,
  ArrowLeft,
  Volume2,
  VolumeX,
  School,
  MonitorCheck,
} from 'lucide-react';
import { DAFTAR_JAM } from '@/types/schedule';
import { getTodayDateString, formatTanggalIndo } from '@/lib/dateUtils';

export const LayarTVDisplayView: React.FC = () => {
  const { jadwalList, appSettings, setActiveTab } = useApp();
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  const todayStr = getTodayDateString();
  const formattedDate = formatTanggalIndo(todayStr, true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${h}:${m}:${s} WIB`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const todaySchedules = jadwalList.filter(
    (j) => j.tanggal === todayStr && j.status !== 'Dibatalkan'
  );

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-8 flex flex-col justify-between -m-4 sm:-m-8">
      {/* Top Header Bar for TV */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* School Branding */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-900/50 shrink-0">
            <School className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white uppercase">
              JADWAL PENGGUNAAN RUANGAN MULTIMEDIA
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-emerald-400">
              {appSettings.namaSekolah} • {appSettings.subNamaSekolah}
            </p>
          </div>
        </div>

        {/* Live Date & Time Clock for Display */}
        <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 py-3 px-6 rounded-2xl">
          <div className="text-right">
            <div className="flex items-center justify-end gap-2 text-xs font-semibold text-slate-400">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>{formattedDate}</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-300 tracking-wider">
              {currentTime || '08:00:00 WIB'}
            </div>
          </div>

          <div className="h-10 w-px bg-slate-800 hidden sm:block" />

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleFullscreen}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              title="Layar Penuh"
            >
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-3.5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>
          </div>
        </div>

      </div>

      {/* Main Grid for 8 Periods - Big High Contrast TV Cards */}
      <div className="my-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {DAFTAR_JAM.map((jam, index) => {
          const schedule = todaySchedules.find((j) => j.jam_ke === jam);
          const isTersedia = !schedule;
          const isSelesai = schedule?.status === 'Selesai';

          return (
            <div
              key={jam}
              className={`rounded-3xl p-5 sm:p-6 border transition-all flex flex-col justify-between min-h-[160px] ${
                isTersedia
                  ? 'bg-slate-900/50 border-slate-800 hover:border-emerald-500/50'
                  : isSelesai
                  ? 'bg-slate-900 border-slate-700/60 opacity-70'
                  : 'bg-gradient-to-b from-emerald-950/80 to-slate-900 border-emerald-500/50 ring-1 ring-emerald-500/30 shadow-xl shadow-emerald-950/50'
              }`}
            >
              {/* Card Header: Period & Status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-black px-2.5 py-1 rounded-xl bg-slate-800 text-slate-200 border border-slate-700">
                    {jam}
                  </span>
                </div>

                {isTersedia ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-emerald-950 text-emerald-400 border border-emerald-800">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    TERSEDIA
                  </span>
                ) : isSelesai ? (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-slate-800 text-slate-400">
                    SELESAI
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-500 text-slate-950 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-slate-950 animate-ping" />
                    DIGUNAKAN
                  </span>
                )}
              </div>

              {/* Card Body: Details */}
              <div className="my-3">
                {schedule ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                        Kelas:
                      </span>
                      <span className="text-base sm:text-lg font-black px-2.5 py-0.5 rounded-lg bg-emerald-900/60 text-white border border-emerald-700">
                        {schedule.nama_kelas}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-white line-clamp-1">
                      {schedule.nama_mapel}
                    </h3>
                    
                    <p className="text-xs sm:text-sm font-medium text-slate-300 line-clamp-1">
                      {schedule.nama_guru}
                    </p>
                  </div>
                ) : (
                  <div className="py-4 text-center">
                    <p className="text-slate-500 text-xs sm:text-sm font-medium italic">
                      Ruangan Kosong / Siap Digunakan
                    </p>
                  </div>
                )}
              </div>

              {/* Card Footer: Note */}
              <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Lab Multimedia</span>
                <span>{schedule ? schedule.keterangan || 'Praktikum' : 'Kapasitas 40 Siswa'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info for TV Screen */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
        <div className="flex items-center gap-2">
          <MonitorCheck className="w-4 h-4 text-emerald-400" />
          <span>
            Pemesanan jadwal hubungi Administrator / Penanggung Jawab Lab ({appSettings.namaPenanggungJawabLab})
          </span>
        </div>
        <div className="text-slate-500 text-[11px]">
          Sistem Penjadwalan Ruang Multimedia • IT Albashiroh Turen
        </div>
      </div>
    </div>
  );
};
