'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon,
  Calendar,
  Clock,
  GraduationCap,
  Users,
  BookOpen,
} from 'lucide-react';
import { DAFTAR_JAM, DAFTAR_HARI } from '@/types/schedule';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = ['#047857', '#0d9488', '#0284c7', '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

export const StatistikView: React.FC = () => {
  const { jadwalList, guruList, kelasList, mapelList } = useApp();

  const activeSchedules = jadwalList.filter((j) => j.status !== 'Dibatalkan');

  // Distribution by Hari
  const dataHari = DAFTAR_HARI.map((hari) => ({
    name: hari,
    total: activeSchedules.filter((j) => j.hari === hari).length,
  }));

  // Distribution by Jam
  const dataJam = DAFTAR_JAM.map((jam) => ({
    name: jam.replace('Jam ke-', 'Jam '),
    total: activeSchedules.filter((j) => j.jam_ke === jam).length,
  }));

  // Distribution by Tingkat (SMP vs SMA)
  const smpCount = activeSchedules.filter((j) => {
    const k = kelasList.find((item) => item.id_kelas === j.id_kelas);
    return k?.tingkat === 'SMP' || j.nama_kelas.startsWith('VII') || j.nama_kelas.startsWith('VIII') || j.nama_kelas.startsWith('IX');
  }).length;

  const smaCount = activeSchedules.length - smpCount;

  const dataTingkat = [
    { name: 'SMP IT Albashiroh', value: smpCount, color: '#0284c7' },
    { name: 'SMA IT Albashiroh', value: smaCount, color: '#047857' },
  ];

  // Top 5 Guru
  const guruUsageMap: Record<string, number> = {};
  activeSchedules.forEach((j) => {
    guruUsageMap[j.nama_guru] = (guruUsageMap[j.nama_guru] || 0) + 1;
  });
  const dataTopGuru = Object.entries(guruUsageMap)
    .map(([nama, count]) => ({ name: nama.split(',')[0], count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  // Top Mapel
  const mapelUsageMap: Record<string, number> = {};
  activeSchedules.forEach((j) => {
    mapelUsageMap[j.nama_mapel] = (mapelUsageMap[j.nama_mapel] || 0) + 1;
  });
  const dataTopMapel = Object.entries(mapelUsageMap)
    .map(([nama, count]) => ({ name: nama, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-800">
              <BarChart3 className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-extrabold text-slate-900">
              Statistik & Analisis Penggunaan Ruang Multimedia
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Visualisasi data pemanfaatan laboratorium multimedia untuk evaluasi pembelajaran digital.
          </p>
        </div>
      </div>

      {/* Top 3 Quick KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Total Akumulasi Reservasi</span>
          <div className="text-2xl font-black text-slate-900 mt-2">{activeSchedules.length} Sesi</div>
          <p className="text-[11px] text-emerald-700 font-bold mt-1">Tercatat dalam sistem</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Proporsi Penggunaan SMP vs SMA</span>
          <div className="text-sm font-bold text-slate-800 mt-2 flex items-center gap-3">
            <span className="text-blue-700">SMP: {smpCount} Sesi</span>
            <span>•</span>
            <span className="text-emerald-700">SMA: {smaCount} Sesi</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Distribusi seimbang antar jenjang</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Guru Terdaftar Aktif</span>
          <div className="text-2xl font-black text-teal-800 mt-2">{guruList.length} Pengajar</div>
          <p className="text-[11px] text-teal-700 font-bold mt-1">Dari {mapelList.length} mata pelajaran</p>
        </div>
      </div>

      {/* Grid Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Penggunaan per Hari */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-700" />
            <h3 className="text-xs font-bold text-slate-900 uppercase">Penggunaan Berdasarkan Hari</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataHari}>
                <XAxis dataKey="name" fontSize={11} stroke="#64748b" />
                <YAxis fontSize={11} stroke="#64748b" allowDecimals={false} />
                <Tooltip
                  formatter={(v: any) => [`${v} Jam`, 'Total Penggunaan']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="total" fill="#047857" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Penggunaan per Jam Pelajaran */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-700" />
            <h3 className="text-xs font-bold text-slate-900 uppercase">Penggunaan Jam ke-1 s/d Jam ke-8</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataJam}>
                <XAxis dataKey="name" fontSize={10} stroke="#64748b" />
                <YAxis fontSize={11} stroke="#64748b" allowDecimals={false} />
                <Tooltip
                  formatter={(v: any) => [`${v} Kali`, 'Frekuensi']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="total" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Top Guru Pengguna Lab */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-700" />
            <h3 className="text-xs font-bold text-slate-900 uppercase">Top Guru Pengguna Ruang Multimedia</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataTopGuru} layout="vertical">
                <XAxis type="number" fontSize={11} stroke="#64748b" allowDecimals={false} />
                <YAxis type="category" dataKey="name" fontSize={10} stroke="#64748b" width={110} />
                <Tooltip
                  formatter={(v: any) => [`${v} Sesi`, 'Jumlah Pemakaian']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="count" fill="#0284c7" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Proporsi SMP vs SMA */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <PieIcon className="w-4 h-4 text-indigo-700" />
            <h3 className="text-xs font-bold text-slate-900 uppercase">Distribusi Jenjang SMP vs SMA IT</h3>
          </div>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataTingkat}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${((percent || 0) * 100).toFixed(0)}%)`}
                >
                  {dataTingkat.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: any) => [`${v} Jam Pelajaran`, 'Penggunaan']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
