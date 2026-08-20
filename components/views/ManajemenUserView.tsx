'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, UserCheck, Key, Lock, User, Plus, Edit2, Trash2 } from 'lucide-react';

export const ManajemenUserView: React.FC = () => {
  const { currentUser, loginAdmin, loginGuru, guruList, showToast } = useApp();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <h1 className="text-xl font-extrabold text-slate-900">
            Manajemen Pengguna & Hak Akses
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Pengaturan peran Administrator dan akun Guru SMA - SMP IT Albashiroh Turen.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Administrator Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Administrator Utama (Lab)</h2>
              <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                Akses Penuh (Full Control)
              </span>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Username Login:</span>
              <span className="font-mono font-bold text-slate-800">admin</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Password Default:</span>
              <span className="font-mono font-bold text-slate-800">12345</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Kewenangan:</span>
              <span className="font-semibold text-emerald-800">Master Data, Penjadwalan, Laporan</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Administrator dapat menambah/mengedit/menghapus guru, kelas, mata pelajaran, jadwal, serta mengunduh laporan bulanan ber-Kop Surat.
          </p>
        </div>

        {/* Guru Accounts Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center font-bold">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Akun Guru Pengajar</h2>
              <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                {guruList.length} Guru Terdaftar
              </span>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Sumber Akun:</span>
              <span className="font-semibold text-slate-800">Database Guru</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Otentikasi:</span>
              <span className="font-semibold text-slate-800">Pilihan Nama Guru / NIP</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Kewenangan:</span>
              <span className="font-semibold text-teal-800">Pemesanan Jadwal & Cek Ketersediaan</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Setiap guru yang dimasukkan ke Database Guru dapat langsung membuat reservasi ruangan multimedia.
          </p>
        </div>

      </div>
    </div>
  );
};
