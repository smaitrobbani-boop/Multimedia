'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Calendar,
  Clock,
  User,
  BookOpen,
  GraduationCap,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Info,
  Layers,
} from 'lucide-react';
import { DAFTAR_JAM, JamKe, Hari } from '@/types/schedule';
import { getHariFromDate, formatTanggalIndo, getTodayDateString } from '@/lib/dateUtils';

export const BuatJadwalView: React.FC = () => {
  const {
    guruList,
    kelasList,
    mapelList,
    addJadwal,
    checkConflict,
    getAvailablePeriods,
    setActiveTab,
    preFillData,
    setPreFillData,
    jadwalList,
  } = useApp();

  // Form states
  const [tanggal, setTanggal] = useState<string>(
    preFillData?.tanggal || getTodayDateString()
  );
  const [jamKe, setJamKe] = useState<JamKe>(
    preFillData?.jam_ke || 'Jam ke-1'
  );
  const [selectedGuruId, setSelectedGuruId] = useState<string>(
    guruList.find((g) => g.status === 'Aktif')?.id_guru || guruList[0]?.id_guru || ''
  );
  const [selectedMapelId, setSelectedMapelId] = useState<string>(
    mapelList[0]?.id_mapel || ''
  );
  const [selectedKelasId, setSelectedKelasId] = useState<string>(
    kelasList[0]?.id_kelas || ''
  );
  const [keterangan, setKeterangan] = useState<string>('');

  // Conflict state derived synchronously
  const conflictWarning = useMemo(() => {
    if (!tanggal || !jamKe) return { hasConflict: false };
    const result = checkConflict(tanggal, jamKe);
    if (result.hasConflict && result.existingJadwal) {
      return {
        hasConflict: true,
        message: `${jamKe} pada hari/tanggal tersebut sudah digunakan oleh ${result.existingJadwal.nama_guru} (${result.existingJadwal.nama_mapel}) untuk kelas ${result.existingJadwal.nama_kelas}. Silakan pilih jam pembelajaran lainnya.`,
        existing: result.existingJadwal,
      };
    }
    return { hasConflict: false };
  }, [tanggal, jamKe, checkConflict]);

  // Handle guru change -> auto update mapel
  const handleGuruChange = (guruId: string) => {
    setSelectedGuruId(guruId);
    const guru = guruList.find((g) => g.id_guru === guruId);
    if (guru) {
      // Find matching mapel
      const matched = mapelList.find((m) =>
        guru.mata_pelajaran.toLowerCase().includes(m.nama_mapel.toLowerCase()) ||
        m.nama_mapel.toLowerCase().includes(guru.mata_pelajaran.toLowerCase())
      );
      if (matched) {
        setSelectedMapelId(matched.id_mapel);
      }
    }
  };

  const availablePeriodsOnSelectedDate = getAvailablePeriods(tanggal);
  const calculatedHari = getHariFromDate(tanggal);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!tanggal || !jamKe || !selectedGuruId || !selectedMapelId || !selectedKelasId) {
      return;
    }

    const result = addJadwal({
      tanggal,
      jam_ke: jamKe,
      id_guru: selectedGuruId,
      id_mapel: selectedMapelId,
      id_kelas: selectedKelasId,
      keterangan: keterangan || 'Pembelajaran Multimedia & Praktikum',
    });

    if (result.success) {
      // Reset or redirect to weekly/daily view
      setKeterangan('');
      setActiveTab('jadwal-mingguan');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Formulir Reservasi Ruangan</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Buat Jadwal Penggunaan Ruang Multimedia
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Sistem akan memvalidasi secara otomatis untuk mencegah terjadinya bentrok jam pembelajaran.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('jadwal-mingguan')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Lihat Grid Mingguan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Form Box */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        
        {/* Step 1: Tanggal & Hari */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-700" />
            1. Pilih Hari & Tanggal Penggunaan
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <input
                type="date"
                required
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
              />
            </div>
            <div className="p-3 bg-emerald-50/80 border border-emerald-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold text-emerald-800 uppercase">Hari Terpilih:</span>
                <p className="text-sm font-extrabold text-emerald-950">
                  {calculatedHari}, {formatTanggalIndo(tanggal, false)}
                </p>
              </div>
              <span className="text-[10px] font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded">
                Senin - Sabtu
              </span>
            </div>
          </div>
        </div>

        {/* Step 2: Jam Pembelajaran Ke (1-8) with live availability pills */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-700" />
              2. Pilih Jam Pembelajaran Ke (1 s/d 8)
            </label>
            <span className="text-xs font-medium text-slate-500">
              {availablePeriodsOnSelectedDate.length} slot tersedia pada tanggal ini
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {DAFTAR_JAM.map((jam) => {
              const clash = checkConflict(tanggal, jam);
              const isOccupied = clash.hasConflict;
              const isSelected = jamKe === jam;

              return (
                <button
                  type="button"
                  key={jam}
                  onClick={() => setJamKe(jam)}
                  className={`p-3 rounded-xl border text-left transition-all relative ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-800 text-white shadow-md ring-2 ring-emerald-600/30'
                      : isOccupied
                      ? 'border-rose-200 bg-rose-50/60 text-rose-950 hover:bg-rose-100/60'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold">{jam}</span>
                    {isOccupied ? (
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                          isSelected ? 'bg-rose-400 text-white' : 'bg-rose-200 text-rose-900'
                        }`}
                      >
                        Terpakai
                      </span>
                    ) : (
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                          isSelected ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        Tersedia
                      </span>
                    )}
                  </div>
                  {isOccupied && clash.existingJadwal && (
                    <p
                      className={`text-[10px] truncate mt-1 ${
                        isSelected ? 'text-emerald-100' : 'text-slate-500'
                      }`}
                    >
                      {clash.existingJadwal.nama_kelas} • {clash.existingJadwal.nama_guru.split(',')[0]}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Conflict Warning Box */}
          {conflictWarning.hasConflict && (
            <div className="mt-4 p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-950 space-y-3 animate-in fade-in">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-rose-900">
                    Peringatan: Jadwal Sudah Terisi (Bentrok)
                  </h4>
                  <p className="text-xs leading-relaxed">{conflictWarning.message}</p>
                </div>
              </div>

              {availablePeriodsOnSelectedDate.length > 0 && (
                <div className="pt-2 border-t border-rose-200">
                  <span className="text-[11px] font-bold text-rose-900 block mb-1.5">
                    Saran: Pilih jam pembelajaran lain yang masih tersedia hari ini:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {availablePeriodsOnSelectedDate.map((altJam) => (
                      <button
                        type="button"
                        key={altJam}
                        onClick={() => setJamKe(altJam)}
                        className="px-2.5 py-1 bg-white hover:bg-emerald-700 hover:text-white border border-rose-300 text-xs font-bold rounded-lg text-emerald-800 transition-colors"
                      >
                        Pilih {altJam} &rarr;
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Step 3: Guru, Mapel, Kelas */}
        <div className="space-y-4 pb-6 border-b border-slate-100">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-700" />
            3. Data Guru, Mata Pelajaran, dan Kelas
          </label>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Guru Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nama Guru (Database Guru)
              </label>
              <select
                required
                value={selectedGuruId}
                onChange={(e) => handleGuruChange(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              >
                {guruList.map((guru) => (
                  <option key={guru.id_guru} value={guru.id_guru}>
                    {guru.nama_guru} ({guru.mata_pelajaran})
                  </option>
                ))}
              </select>
            </div>

            {/* Mapel Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Mata Pelajaran
              </label>
              <select
                required
                value={selectedMapelId}
                onChange={(e) => setSelectedMapelId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              >
                {mapelList.map((mapel) => (
                  <option key={mapel.id_mapel} value={mapel.id_mapel}>
                    {mapel.nama_mapel}
                  </option>
                ))}
              </select>
            </div>

            {/* Kelas Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Kelas
              </label>
              <select
                required
                value={selectedKelasId}
                onChange={(e) => setSelectedKelasId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              >
                <optgroup label="Tingkat SMP IT">
                  {kelasList
                    .filter((k) => k.tingkat === 'SMP')
                    .map((kelas) => (
                      <option key={kelas.id_kelas} value={kelas.id_kelas}>
                        Kelas {kelas.nama_kelas} (SMP)
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Tingkat SMA IT">
                  {kelasList
                    .filter((k) => k.tingkat === 'SMA')
                    .map((kelas) => (
                      <option key={kelas.id_kelas} value={kelas.id_kelas}>
                        Kelas {kelas.nama_kelas} (SMA)
                      </option>
                    ))}
                </optgroup>
              </select>
            </div>
          </div>
        </div>

        {/* Step 4: Keterangan / Keperluan */}
        <div className="space-y-2">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-700" />
            4. Keterangan / Keperluan Penggunaan Ruangan
          </label>
          <textarea
            rows={3}
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
            placeholder="Contoh: Pembelajaran menggunakan media video interaktif, praktikum simulasi digital, atau kuis online."
            className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
          />
        </div>

        {/* Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('jadwal-mingguan')}
            className="w-full sm:w-auto px-5 py-2.5 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-colors"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={conflictWarning.hasConflict}
            className={`w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-white shadow-md transition-all flex items-center justify-center gap-2 ${
              conflictWarning.hasConflict
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-emerald-700 hover:bg-emerald-800 shadow-emerald-700/20'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Simpan Jadwal Penggunaan</span>
          </button>
        </div>

      </form>
    </div>
  );
};
