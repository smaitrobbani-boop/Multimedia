'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Tv,
  Monitor,
  Calendar,
  Clock,
  ShieldCheck,
  UserCheck,
  User,
  LogOut,
  LogIn,
  Menu,
  Sparkles,
  School,
} from 'lucide-react';
import { AuthModal } from './AuthModal';
import { formatTanggalIndo, getTodayDateString } from '@/lib/dateUtils';

interface NavbarProps {
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { currentUser, isAdmin, isGuru, logout, activeTab, setActiveTab, appSettings } = useApp();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}:${seconds} WIB`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const todayStr = getTodayDateString();
  const formattedDate = formatTanggalIndo(todayStr, true);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            
            {/* Left: Mobile Toggle & Brand */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onToggleSidebar}
                className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                aria-label="Buka Menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div
                onClick={() => setActiveTab('dashboard')}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-800 via-emerald-700 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-800/20 group-hover:scale-105 transition-transform">
                  <Monitor className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900">
                      RUANG MULTIMEDIA
                    </span>
                    <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      LIVE
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-emerald-800 line-clamp-1">
                    {appSettings.namaSekolah}
                  </p>
                </div>
              </div>
            </div>

            {/* Center: Live Date & Time for School */}
            <div className="hidden md:flex items-center gap-4 bg-slate-50 border border-slate-200/90 py-1.5 px-3.5 rounded-full text-xs font-medium text-slate-700">
              <div className="flex items-center gap-1.5 text-slate-600">
                <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                <span>{formattedDate}</span>
              </div>
              <div className="h-3 w-px bg-slate-300" />
              <div className="flex items-center gap-1.5 text-slate-800 font-mono font-semibold">
                <Clock className="w-3.5 h-3.5 text-teal-700" />
                <span>{currentTime || '08:00 WIB'}</span>
              </div>
            </div>

            {/* Right: Quick TV Display Button & User Profile / Login */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* TV Mode Button */}
              <button
                type="button"
                onClick={() => setActiveTab('layar-tv')}
                className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  activeTab === 'layar-tv'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300'
                }`}
                title="Buka Layar Display TV Kios untuk Pintu Lab atau Lobi"
              >
                <Tv className="w-3.5 h-3.5 text-emerald-700" />
                <span>Layar TV Display</span>
              </button>

              {/* User Account / Role Button */}
              <div className="flex items-center gap-2">
                <div
                  onClick={() => setIsAuthOpen(true)}
                  className="cursor-pointer flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-all shadow-2xs"
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                      isAdmin
                        ? 'bg-emerald-700 text-white'
                        : isGuru
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {isAdmin ? (
                      <ShieldCheck className="w-4 h-4" />
                    ) : isGuru ? (
                      <UserCheck className="w-4 h-4" />
                    ) : (
                      <User className="w-4 h-4" />
                    )}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-bold text-slate-800 line-clamp-1 leading-tight">
                      {currentUser.nama}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-700 uppercase tracking-wider">
                      {isAdmin ? 'ADMINISTRATOR' : isGuru ? 'GURU MAPEL' : 'TAMU / GURU'}
                    </p>
                  </div>
                </div>

                {isAdmin || isGuru ? (
                  <button
                    onClick={logout}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                    title="Keluar Akun"
                    aria-label="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setIsAuthOpen(true)}
                    className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Login</span>
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      </header>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
};
