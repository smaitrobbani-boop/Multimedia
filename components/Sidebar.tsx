'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  CalendarDays,
  CalendarRange,
  PlusCircle,
  History,
  Tv,
  GraduationCap,
  Users,
  BookOpen,
  FileSpreadsheet,
  BarChart3,
  Download,
  Settings,
  Shield,
  HelpCircle,
  X,
  Sparkles,
} from 'lucide-react';
import { getTodayDateString } from '@/lib/dateUtils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | null;
  badgeColor?: string;
  highlight?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { activeTab, setActiveTab, isAdmin, jadwalList, guruList, kelasList } = useApp();

  const todayStr = getTodayDateString();
  const todaySchedulesCount = jadwalList.filter(
    (j) => j.tanggal === todayStr && j.status !== 'Dibatalkan'
  ).length;

  const navSections: NavSection[] = [
    {
      title: 'DASHBOARD',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard Utama',
          icon: <LayoutDashboard className="w-4 h-4" />,
          badge: null,
        },
      ],
    },
    {
      title: 'JADWAL',
      items: [
        {
          id: 'jadwal-hari-ini',
          label: 'Jadwal Hari Ini',
          icon: <CalendarDays className="w-4 h-4" />,
          badge: todaySchedulesCount > 0 ? `${todaySchedulesCount}` : null,
          badgeColor: 'bg-emerald-100 text-emerald-800',
        },
        {
          id: 'jadwal-mingguan',
          label: 'Jadwal Mingguan',
          icon: <CalendarRange className="w-4 h-4" />,
          badge: 'Grid 6x8',
          badgeColor: 'bg-slate-100 text-slate-700',
        },
        {
          id: 'buat-jadwal',
          label: 'Buat Jadwal',
          icon: <PlusCircle className="w-4 h-4" />,
          highlight: true,
        },
        {
          id: 'riwayat-jadwal',
          label: 'Riwayat Jadwal',
          icon: <History className="w-4 h-4" />,
        },
        {
          id: 'layar-tv',
          label: 'Layar TV Display',
          icon: <Tv className="w-4 h-4" />,
          badge: 'Kios',
          badgeColor: 'bg-amber-100 text-amber-800',
        },
      ],
    },
    {
      title: 'MASTER DATA',
      items: [
        {
          id: 'data-guru',
          label: 'Data Guru',
          icon: <Users className="w-4 h-4" />,
          badge: `${guruList.length}`,
          badgeColor: 'bg-teal-100 text-teal-800',
        },
        {
          id: 'data-kelas',
          label: 'Data Kelas',
          icon: <GraduationCap className="w-4 h-4" />,
          badge: `${kelasList.length}`,
          badgeColor: 'bg-blue-100 text-blue-800',
        },
        {
          id: 'data-mapel',
          label: 'Data Mata Pelajaran',
          icon: <BookOpen className="w-4 h-4" />,
        },
      ],
    },
    {
      title: 'LAPORAN & ANALISIS',
      items: [
        {
          id: 'laporan-bulanan',
          label: 'Laporan Bulanan',
          icon: <FileSpreadsheet className="w-4 h-4" />,
        },
        {
          id: 'statistik',
          label: 'Statistik Penggunaan',
          icon: <BarChart3 className="w-4 h-4" />,
        },
        {
          id: 'export-laporan',
          label: 'Export & Cetak PDF',
          icon: <Download className="w-4 h-4" />,
        },
      ],
    },
    {
      title: 'PENGATURAN',
      items: [
        {
          id: 'pengaturan',
          label: 'Pengaturan Aplikasi',
          icon: <Settings className="w-4 h-4" />,
        },
        {
          id: 'manajemen-user',
          label: 'Manajemen Pengguna',
          icon: <Shield className="w-4 h-4" />,
        },
        {
          id: 'panduan',
          label: 'Panduan Sistem',
          icon: <HelpCircle className="w-4 h-4" />,
        },
      ],
    },
  ];

  const handleSelect = (id: string) => {
    setActiveTab(id);
    onClose();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } pt-16 lg:pt-0`}
      >
        {/* Header inside sidebar for desktop */}
        <div className="p-4 border-b border-slate-100 hidden lg:flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center text-white font-bold text-xs">
              IT
            </div>
            <div>
              <h2 className="text-xs font-extrabold text-slate-800 tracking-wide">
                ALBASHIROH TUREN
              </h2>
              <p className="text-[10px] text-slate-500 font-medium">Multimedia Management</p>
            </div>
          </div>
        </div>

        {/* Mobile close button */}
        <div className="lg:hidden absolute top-4 right-4">
          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-200">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <p className="px-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                {section.title}
              </p>
              <div className="space-y-0.5 mt-1">
                {section.items.map((item) => {
                  const isActive = activeTab === item.id;
                  const isHighlight = item.highlight;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-xl transition-all ${
                        isActive
                          ? 'bg-emerald-800 text-white shadow-xs font-bold'
                          : isHighlight
                          ? 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/80 font-bold'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={isActive ? 'text-white' : isHighlight ? 'text-emerald-700' : 'text-slate-500'}>
                          {item.icon}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </div>

                      {item.badge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                            isActive ? 'bg-white/20 text-white' : item.badgeColor || 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2 text-[11px] text-slate-600">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-slate-700">Lab Multimedia: Siap Pakai</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Kapasitas 40 Komputer & Proyektor
          </p>
        </div>
      </aside>
    </>
  );
};
