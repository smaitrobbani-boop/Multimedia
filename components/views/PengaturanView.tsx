'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Settings,
  School,
  User,
  Shield,
  RotateCcw,
  CheckCircle2,
  Lock,
  KeyRound,
  HelpCircle,
  Sparkles,
} from 'lucide-react';

export const PengaturanView: React.FC = () => {
  const { appSettings, updateAppSettings, resetToDefaultData, currentUser, showToast } = useApp();

  const [namaSekolah, setNamaSekolah] = useState(appSettings.namaSekolah);
  const [subNamaSekolah, setSubNamaSekolah] = useState(appSettings.subNamaSekolah);
  const [alamatSekolah, setAlamatSekolah] = useState(appSettings.alamatSekolah);
  const [teleponSekolah, setTeleponSekolah] = useState(appSettings.teleponSekolah);
  const [namaKepalaSekolah, setNamaKepalaSekolah] = useState(appSettings.namaKepalaSekolah);
  const [nipKepalaSekolah, setNipKepalaSekolah] = useState(appSettings.nipKepalaSekolah);
  const [namaPenanggungJawabLab, setNamaPenanggungJawabLab] = useState(appSettings.namaPenanggungJawabLab);
  const [nipPenanggungJawabLab, setNipPenanggungJawabLab] = useState(appSettings.nipPenanggungJawabLab);
  const [kapasitasRuangan, setKapasitasRuangan] = useState(appSettings.kapasitasRuangan);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateAppSettings({
      namaSekolah,
      subNamaSekolah,
      alamatSekolah,
      teleponSekolah,
      namaKepalaSekolah,
      nipKepalaSekolah,
      namaPenanggungJawabLab,
      nipPenanggungJawabLab,
      kapasitasRuangan: Number(kapasitasRuangan) || 40,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-slate-100 text-slate-800">
            <Settings className="w-4 h-4" />
          </span>
          <h1 className="text-xl font-extrabold text-slate-900">
            Pengaturan Aplikasi & Konfigurasi Lab
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Atur informasi sekolah, kop surat laporan resmi, dan manajemen akun pengguna.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Form Konfigurasi Sekolah & Lab */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <form onSubmit={handleSaveSettings} className="space-y-5 text-xs">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-800 font-extrabold text-sm">
              <School className="w-4 h-4 text-emerald-700" />
              <span>Profil Sekolah & Kop Surat Laporan</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Resmi Sekolah
                </label>
                <input
                  type="text"
                  required
                  value={namaSekolah}
                  onChange={(e) => setNamaSekolah(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Yayasan / Sub Identitas
                </label>
                <input
                  type="text"
                  value={subNamaSekolah}
                  onChange={(e) => setSubNamaSekolah(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Alamat Lengkap Sekolah
                </label>
                <input
                  type="text"
                  value={alamatSekolah}
                  onChange={(e) => setAlamatSekolah(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor Telepon / Kontak
                </label>
                <input
                  type="text"
                  value={teleponSekolah}
                  onChange={(e) => setTeleponSekolah(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
                />
              </div>
            </div>

            <div className="pt-3 flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-800 font-extrabold text-sm">
              <User className="w-4 h-4 text-emerald-700" />
              <span>Pejabat Penandatangan Laporan Bulanan</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Kepala Sekolah
                </label>
                <input
                  type="text"
                  value={namaKepalaSekolah}
                  onChange={(e) => setNamaKepalaSekolah(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  NIP Kepala Sekolah
                </label>
                <input
                  type="text"
                  value={nipKepalaSekolah}
                  onChange={(e) => setNipKepalaSekolah(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Penanggung Jawab / Kepala Lab
                </label>
                <input
                  type="text"
                  value={namaPenanggungJawabLab}
                  onChange={(e) => setNamaPenanggungJawabLab(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  NIP Penanggung Jawab Lab
                </label>
                <input
                  type="text"
                  value={nipPenanggungJawabLab}
                  onChange={(e) => setNipPenanggungJawabLab(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                />
              </div>
            </div>

            <div className="w-full sm:w-1/2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kapasitas Komputer Siswa di Ruangan
              </label>
              <input
                type="number"
                value={kapasitasRuangan}
                onChange={(e) => setKapasitasRuangan(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-xs transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simpan Perubahan Pengaturan</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right 1 Col: User Management & Reset */}
        <div className="space-y-6">
          
          {/* User Access Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-700" />
              <h3 className="text-xs font-bold text-slate-900 uppercase">Akses Akun Administrator</h3>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl space-y-2 text-xs text-emerald-950">
              <p className="font-bold">Kredensial Default Login:</p>
              <div className="font-mono text-xs space-y-0.5">
                <div>Username: <strong>admin</strong></div>
                <div>Password: <strong>12345</strong></div>
              </div>
              <p className="text-[10px] text-emerald-800 pt-1 border-t border-emerald-200/80">
                Administrator memiliki hak penuh mengelola master data, jadwal, dan unduhan laporan.
              </p>
            </div>

            <div className="text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-slate-700">Sesi Aktif:</p>
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 font-medium">
                {currentUser.nama} ({currentUser.role.toUpperCase()})
              </div>
            </div>
          </div>

          {/* Reset System */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-rose-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase">Reset Data Awal</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Kembalikan database guru, kelas, mata pelajaran, dan jadwal ke data awal contoh sekolah Albashiroh Turen.
            </p>
            <button
              onClick={() => {
                if (window.confirm('Apakah Anda yakin ingin mengembalikan seluruh data ke kondisi awal?')) {
                  resetToDefaultData();
                }
              }}
              className="w-full py-2 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset ke Data Awal</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
