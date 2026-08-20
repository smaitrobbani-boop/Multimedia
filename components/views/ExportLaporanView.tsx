'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Download,
  FileSpreadsheet,
  Printer,
  Calendar,
  Database,
  CheckCircle,
  Sparkles,
  Users,
  GraduationCap,
  FileText,
  Loader2,
} from 'lucide-react';
import { formatTanggalIndo } from '@/lib/dateUtils';
import { downloadMonthlyReportPDF } from '@/lib/pdfExport';

export const ExportLaporanView: React.FC = () => {
  const { jadwalList, guruList, kelasList, mapelList, appSettings, setActiveTab, showToast } = useApp();
  const [isExportingPDF, setIsExportingPDF] = useState(false);

  const currentYear = new Date().getFullYear();
  const currentMonthNum = String(new Date().getMonth() + 1).padStart(2, '0');
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const currentMonthName = monthNames[new Date().getMonth()];

  const handleQuickDownloadCurrentMonthPDF = () => {
    try {
      setIsExportingPDF(true);
      const targetPrefix = `${currentYear}-${currentMonthNum}`;
      const monthlyData = jadwalList.filter(
        (j) => j.tanggal.startsWith(targetPrefix) && j.status !== 'Dibatalkan'
      );

      // Top Guru
      const guruCounts: Record<string, number> = {};
      monthlyData.forEach((d) => {
        guruCounts[d.nama_guru] = (guruCounts[d.nama_guru] || 0) + 1;
      });
      const topGuru = Object.entries(guruCounts).sort((a, b) => b[1] - a[1])[0] || ['-', 0];

      // Top Mapel
      const mapelCounts: Record<string, number> = {};
      monthlyData.forEach((d) => {
        mapelCounts[d.nama_mapel] = (mapelCounts[d.nama_mapel] || 0) + 1;
      });
      const topMapel = Object.entries(mapelCounts).sort((a, b) => b[1] - a[1])[0] || ['-', 0];

      // Top Kelas
      const kelasCounts: Record<string, number> = {};
      monthlyData.forEach((d) => {
        kelasCounts[d.nama_kelas] = (kelasCounts[d.nama_kelas] || 0) + 1;
      });
      const topKelas = Object.entries(kelasCounts).sort((a, b) => b[1] - a[1])[0] || ['-', 0];

      const filename = downloadMonthlyReportPDF({
        monthlyData,
        selectedMonthName: currentMonthName,
        selectedYear: String(currentYear),
        appSettings,
        summaryStats: {
          totalPenggunaan: monthlyData.length,
          topGuru: [topGuru[0], Number(topGuru[1])],
          topMapel: [topMapel[0], Number(topMapel[1])],
          topKelas: [topKelas[0], Number(topKelas[1])],
        },
      });

      showToast('success', 'PDF Terunduh', `Laporan PDF bulan ${currentMonthName} ${currentYear} (${filename}) berhasil dibuat.`);
    } catch (err) {
      console.error(err);
      showToast('error', 'Gagal Membuat PDF', 'Terjadi kesalahan saat memproses file PDF.');
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleExportAllSchedules = () => {
    const headers = ['No', 'ID Jadwal', 'Tanggal', 'Hari', 'Jam Ke', 'Guru', 'Mata Pelajaran', 'Kelas', 'Keterangan', 'Status'];
    const rows = jadwalList.map((j, idx) => [
      idx + 1,
      j.id_jadwal,
      j.tanggal,
      j.hari,
      j.jam_ke,
      `"${j.nama_guru.replace(/"/g, '""')}"`,
      `"${j.nama_mapel.replace(/"/g, '""')}"`,
      j.nama_kelas,
      `"${(j.keterangan || '').replace(/"/g, '""')}"`,
      j.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Semua_Jadwal_Multimedia_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('success', 'Export Sukses', 'Seluruh data jadwal berhasil diekspor.');
  };

  const handleExportGuru = () => {
    const headers = ['ID Guru', 'Nama Guru', 'NIP', 'Mata Pelajaran', 'Nomor WhatsApp', 'Status'];
    const rows = guruList.map((g) => [
      g.id_guru,
      `"${g.nama_guru.replace(/"/g, '""')}"`,
      `"${g.nip}"`,
      `"${g.mata_pelajaran.replace(/"/g, '""')}"`,
      `"${g.nomor_whatsapp || ''}"`,
      g.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Master_Guru_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('success', 'Export Sukses', 'Data Master Guru berhasil diekspor.');
  };

  const handleExportJSON = () => {
    const backupData = {
      app: 'Sistem Penjadwalan Ruang Multimedia SMA-SMP IT Albashiroh Turen',
      export_date: new Date().toISOString(),
      guru: guruList,
      kelas: kelasList,
      mapel: mapelList,
      jadwal: jadwalList,
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `Backup_Multimedia_Albashiroh_${new Date().toISOString().substring(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('success', 'Backup Selesai', 'Backup JSON sistem berhasil diunduh.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
            <Download className="w-4 h-4" />
          </span>
          <h1 className="text-xl font-extrabold text-slate-900">
            Pusat Export Data & Laporan Resmi
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Unduh laporan bulanan, data jadwal, master data guru, atau backup lengkap sistem dalam berbagai format.
        </p>
      </div>

      {/* 3 Export Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Laporan Bulanan Resmi PDF */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Printer className="w-5 h-5 text-emerald-400" />
            </div>
            <h2 className="text-base font-extrabold text-slate-900">
              Laporan Bulanan Resmi (PDF)
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Format lengkap Kop Surat SMA - SMP IT Albashiroh Turen, tabel rekapan pemakaian, statistik, dan tanda tangan Kepala Sekolah serta Penanggung Jawab Lab.
            </p>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleQuickDownloadCurrentMonthPDF}
              disabled={isExportingPDF}
              className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
            >
              {isExportingPDF ? (
                <Loader2 className="w-4 h-4 animate-spin text-emerald-200" />
              ) : (
                <FileText className="w-4 h-4 text-emerald-300" />
              )}
              <span>Download PDF Bulan Ini</span>
            </button>
            <button
              onClick={() => setActiveTab('laporan-bulanan')}
              className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              <span>Buka Menu Cetak & Filter &rarr;</span>
            </button>
          </div>
        </div>

        {/* Card 2: Export Data Jadwal CSV/Excel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h2 className="text-base font-extrabold text-slate-900">
              Export Data Jadwal (Excel / CSV)
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ekspor seluruh data reservasi jadwal multimedia ({jadwalList.length} baris data) untuk dibuka langsung di Microsoft Excel atau Google Sheets.
            </p>
          </div>

          <button
            onClick={handleExportAllSchedules}
            className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download CSV Jadwal</span>
          </button>
        </div>

        {/* Card 3: Master Data & Backup Lengkap */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-base font-extrabold text-slate-900">
              Master Guru & Backup JSON
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Unduh database {guruList.length} guru pengajar terdaftar atau simpan salinan cadangan (backup JSON) seluruh database aplikasi.
            </p>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleExportGuru}
              className="w-full py-2 px-3 bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Users className="w-3.5 h-3.5 text-teal-700" />
              <span>Download Master Guru (CSV)</span>
            </button>
            <button
              onClick={handleExportJSON}
              className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Database className="w-3.5 h-3.5 text-slate-600" />
              <span>Download Backup Sistem (.json)</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
