'use client';

import React from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { ToastContainer } from '@/components/ToastContainer';

// Views
import { DashboardView } from '@/components/views/DashboardView';
import { JadwalHariIniView } from '@/components/views/JadwalHariIniView';
import { BuatJadwalView } from '@/components/views/BuatJadwalView';
import { JadwalMingguanView } from '@/components/views/JadwalMingguanView';
import { RiwayatJadwalView } from '@/components/views/RiwayatJadwalView';
import { LaporanBulananView } from '@/components/views/LaporanBulananView';
import { StatistikView } from '@/components/views/StatistikView';
import { DataGuruView } from '@/components/views/DataGuruView';
import { DataKelasView } from '@/components/views/DataKelasView';
import { DataMapelView } from '@/components/views/DataMapelView';
import { LayarTVDisplayView } from '@/components/views/LayarTVDisplayView';
import { ExportLaporanView } from '@/components/views/ExportLaporanView';
import { ManajemenUserView } from '@/components/views/ManajemenUserView';
import { PengaturanView } from '@/components/views/PengaturanView';
import { PanduanView } from '@/components/views/PanduanView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  // If in TV Display Mode, render without layout shell
  if (activeTab === 'layar-tv') {
    return (
      <div className="min-h-screen bg-slate-950">
        <LayarTVDisplayView />
        <ToastContainer />
      </div>
    );
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'jadwal-hari-ini':
        return <JadwalHariIniView />;
      case 'buat-jadwal':
        return <BuatJadwalView />;
      case 'jadwal-mingguan':
        return <JadwalMingguanView />;
      case 'riwayat-jadwal':
        return <RiwayatJadwalView />;
      case 'laporan-bulanan':
        return <LaporanBulananView />;
      case 'statistik':
        return <StatistikView />;
      case 'data-guru':
        return <DataGuruView />;
      case 'data-kelas':
        return <DataKelasView />;
      case 'data-mapel':
        return <DataMapelView />;
      case 'export-laporan':
        return <ExportLaporanView />;
      case 'manajemen-user':
        return <ManajemenUserView />;
      case 'pengaturan':
        return <PengaturanView />;
      case 'panduan':
        return <PanduanView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 antialiased selection:bg-emerald-200 selection:text-emerald-950">
      {/* Top Navigation */}
      <Navbar onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        {/* Left Sidebar Navigation */}
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        {/* Dynamic Center/Right Content Area */}
        <main className="flex-1 min-w-0 transition-all duration-200 lg:pl-64">
          {renderActiveView()}
        </main>
      </div>

      {/* Global Modals & Toasts */}
      <ToastContainer />
    </div>
  );
};

export default function HomePage() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
