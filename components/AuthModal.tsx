'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, UserCheck, Lock, User, KeyRound, Check, X, AlertCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { loginAdmin, loginGuru, currentUser, guruList } = useApp();
  const [mode, setMode] = useState<'admin' | 'guru'>('admin');
  
  // Admin form
  const [adminUsername, setAdminUsername] = useState('admin');
  const [adminPassword, setAdminPassword] = useState('12345');
  const [adminError, setAdminError] = useState('');

  // Guru selection
  const [selectedGuruId, setSelectedGuruId] = useState(guruList[0]?.id_guru || '');

  if (!isOpen) return null;

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    const success = loginAdmin(adminUsername, adminPassword);
    if (success) {
      onClose();
    } else {
      setAdminError('Username atau password salah. Silakan coba username "admin" & password "12345"');
    }
  };

  const handleGuruSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGuruId) return;
    const success = loginGuru(selectedGuruId);
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-emerald-200 hover:text-white p-1.5 rounded-lg bg-emerald-950/30 hover:bg-emerald-950/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-700/60 rounded-xl border border-emerald-500/30">
              <ShieldCheck className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Autentikasi Pengguna</h3>
              <p className="text-xs text-emerald-200">SMA - SMP IT ALBASHIROH TUREN</p>
            </div>
          </div>
        </div>

        {/* Tab switch */}
        <div className="grid grid-cols-2 p-2 bg-slate-100 border-b border-slate-200">
          <button
            type="button"
            onClick={() => setMode('admin')}
            className={`py-2 px-3 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
              mode === 'admin'
                ? 'bg-white text-emerald-800 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Lock className="w-4 h-4 text-emerald-600" />
            Administrator
          </button>
          <button
            type="button"
            onClick={() => setMode('guru')}
            className={`py-2 px-3 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
              mode === 'guru'
                ? 'bg-white text-teal-800 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-4 h-4 text-teal-600" />
            Login Guru
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {mode === 'admin' ? (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Kredensial Default Administrator:</span>
                  <div className="mt-1 flex gap-4 text-emerald-800 font-mono text-xs">
                    <span>User: <strong>admin</strong></span>
                    <span>Pass: <strong>12345</strong></span>
                  </div>
                </div>
              </div>

              {adminError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{adminError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Username Administrator
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={adminUsername}
                    onChange={(e) => setAdminUsername(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    placeholder="Masukkan username"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                    placeholder="Masukkan password"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-medium rounded-xl text-sm shadow-md shadow-emerald-700/20 transition-all flex items-center justify-center gap-2 mt-2"
              >
                <Lock className="w-4 h-4" />
                Masuk sebagai Administrator
              </button>
            </form>
          ) : (
            <form onSubmit={handleGuruSubmit} className="space-y-4">
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-xs text-teal-900 flex items-start gap-2">
                <UserCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  Pilih nama guru yang terdaftar dalam <strong>Database Guru</strong> untuk membuat jadwal dan melihat riwayat Anda.
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Pilih Akun Guru
                </label>
                <select
                  value={selectedGuruId}
                  onChange={(e) => setSelectedGuruId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:bg-white"
                >
                  {guruList.map((guru) => (
                    <option key={guru.id_guru} value={guru.id_guru}>
                      {guru.nama_guru} — {guru.mata_pelajaran} ({guru.status})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-teal-700 hover:bg-teal-800 text-white font-medium rounded-xl text-sm shadow-md shadow-teal-700/20 transition-all flex items-center justify-center gap-2 mt-2"
              >
                <Check className="w-4 h-4" />
                Masuk sebagai Guru
              </button>
            </form>
          )}

          {/* Current status info */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Sesi saat ini:</span>
            <span className="font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
              {currentUser.nama} ({currentUser.role.toUpperCase()})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
