'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import {
  FileSpreadsheet,
  Printer,
  Download,
  Filter,
  Users,
  BookOpen,
  GraduationCap,
  Calendar,
  BarChart2,
  CheckCircle2,
  Clock,
  Sparkles,
  School,
  FileText,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import { formatTanggalIndo } from '@/lib/dateUtils';
import { DAFTAR_JAM, DAFTAR_HARI, JamKe, Hari } from '@/types/schedule';
import {
  downloadMonthlyReportPDF,
  openMonthlyReportPDFInNewTab,
} from '@/lib/pdfExport';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const LaporanBulananView: React.FC = () => {
  const { jadwalList, guruList, kelasList, mapelList, appSettings, showToast } = useApp();

  const currentYear = new Date().getFullYear();
  const currentMonthNum = String(new Date().getMonth() + 1).padStart(2, '0');

  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonthNum);
  const [selectedYear, setSelectedYear] = useState<string>(String(currentYear));
  const [selectedGuru, setSelectedGuru] = useState<string>('');
  const [selectedMapel, setSelectedMapel] = useState<string>('');
  const [selectedKelas, setSelectedKelas] = useState<string>('');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState<boolean>(false);

  const monthNames = [
    { num: '01', name: 'Januari' },
    { num: '02', name: 'Februari' },
    { num: '03', name: 'Maret' },
    { num: '04', name: 'April' },
    { num: '05', name: 'Mei' },
    { num: '06', name: 'Juni' },
    { num: '07', name: 'Juli' },
    { num: '08', name: 'Agustus' },
    { num: '09', name: 'September' },
    { num: '10', name: 'Oktober' },
    { num: '11', name: 'November' },
    { num: '12', name: 'Desember' },
  ];

  const targetPrefix = `${selectedYear}-${selectedMonth}`;

  // Filtered schedules for this month
  const monthlyData = useMemo(() => {
    return jadwalList.filter((item) => {
      const matchMonth = item.tanggal.startsWith(targetPrefix);
      const matchNotCancelled = item.status !== 'Dibatalkan';
      const matchGuru = !selectedGuru || item.id_guru === selectedGuru;
      const matchMapel = !selectedMapel || item.id_mapel === selectedMapel;
      const matchKelas = !selectedKelas || item.id_kelas === selectedKelas;

      return matchMonth && matchNotCancelled && matchGuru && matchMapel && matchKelas;
    });
  }, [jadwalList, targetPrefix, selectedGuru, selectedMapel, selectedKelas]);

  // Statistics Computations
  const totalPenggunaan = monthlyData.length;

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

  // Day distribution chart data
  const dayDistribution = DAFTAR_HARI.map((hari) => {
    const count = monthlyData.filter((d) => d.hari === hari).length;
    return { name: hari, count };
  });

  // Period distribution chart data
  const periodDistribution = DAFTAR_JAM.map((jam) => {
    const count = monthlyData.filter((d) => d.jam_ke === jam).length;
    return { name: jam.replace('Jam ke-', 'J-'), count };
  });

  // Subject distribution
  const subjectChartData = Object.entries(mapelCounts).map(([name, count]) => ({
    name,
    count,
  }));

  const selectedMonthName = monthNames.find((m) => m.num === selectedMonth)?.name || selectedMonth;

  // Selected filter labels
  const selectedGuruObj = guruList.find((g) => g.id_guru === selectedGuru);
  const selectedMapelObj = mapelList.find((m) => m.id_mapel === selectedMapel);
  const selectedKelasObj = kelasList.find((k) => k.id_kelas === selectedKelas);

  const getPdfParams = () => ({
    monthlyData,
    selectedMonthName,
    selectedYear,
    appSettings,
    filterInfo: {
      guruName: selectedGuruObj?.nama_guru,
      mapelName: selectedMapelObj?.nama_mapel,
      kelasName: selectedKelasObj?.nama_kelas,
    },
    summaryStats: {
      totalPenggunaan,
      topGuru: [topGuru[0], Number(topGuru[1])] as [string, number],
      topMapel: [topMapel[0], Number(topMapel[1])] as [string, number],
      topKelas: [topKelas[0], Number(topKelas[1])] as [string, number],
    },
  });

  const handleDownloadPDF = () => {
    try {
      setIsGeneratingPDF(true);
      const filename = downloadMonthlyReportPDF(getPdfParams());
      showToast('success', 'PDF Berhasil Dibuat', `File "${filename}" berhasil diunduh ke perangkat Anda.`);
    } catch (err) {
      console.error('Error generating PDF:', err);
      showToast('error', 'Gagal Membuat PDF', 'Terjadi kesalahan saat memproses file PDF. Silakan coba lagi.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handlePreviewPDF = () => {
    try {
      openMonthlyReportPDFInNewTab(getPdfParams());
      showToast('info', 'Membuka PDF', 'Pratinjau laporan PDF dibuka pada tab baru.');
    } catch (err) {
      console.error('Error previewing PDF:', err);
      showToast('error', 'Gagal Membuka PDF', 'Popup mungkin diblokir oleh peramban. Silakan gunakan tombol Download PDF.');
    }
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch (err) {
      console.error('Print error:', err);
      handleDownloadPDF();
    }
  };

  const handleExportCSV = () => {
    if (monthlyData.length === 0) {
      showToast('warning', 'Data Kosong', 'Tidak ada data laporan untuk bulan yang dipilih.');
      return;
    }

    const headers = ['No', 'Tanggal', 'Hari', 'Jam Ke', 'Guru', 'Mata Pelajaran', 'Kelas', 'Keterangan', 'Status'];
    const rows = monthlyData.map((j, idx) => [
      idx + 1,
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
    link.setAttribute('download', `Laporan_Multimedia_${selectedMonthName}_${selectedYear}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('success', 'Export Sukses', `Laporan bulan ${selectedMonthName} ${selectedYear} berhasil diunduh.`);
  };

  return (
    <div className="space-y-6">
      {/* Non-Print Action Header */}
      <div className="print:hidden bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
              <FileSpreadsheet className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-extrabold text-slate-900">
              Laporan Penggunaan Ruangan Multimedia
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Rekapitulasi berkala penggunaan laboratorium multimedia bulanan dengan statistik, export PDF resmi, dan CSV.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Main Download PDF Button */}
          <button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-2"
            title="Download file dokumen PDF resmi lengkap dengan Kop Surat dan Tanda Tangan"
          >
            {isGeneratingPDF ? (
              <Loader2 className="w-4 h-4 animate-spin text-emerald-200" />
            ) : (
              <FileText className="w-4 h-4 text-emerald-300" />
            )}
            <span>Download PDF Resmi</span>
          </button>

          {/* Preview / Print PDF Tab */}
          <button
            onClick={handlePreviewPDF}
            className="px-3.5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            title="Buka pratinjau dokumen PDF di tab baru peramban"
          >
            <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
            <span>Lihat PDF</span>
          </button>

          {/* Print Browser */}
          <button
            onClick={handlePrint}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            title="Cetak tampilan halaman langsung via peramban"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            <span>Print</span>
          </button>

          {/* Export Excel (CSV) */}
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-teal-700" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Selector Panel */}
      <div className="print:hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <Filter className="w-4 h-4 text-emerald-700" />
          <span>Filter Periode & Parameter Laporan</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          {/* Bulan */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Pilih Bulan</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
            >
              {monthNames.map((m) => (
                <option key={m.num} value={m.num}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          {/* Tahun */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Tahun</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
            >
              <option value="2025">2025</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
            </select>
          </div>

          {/* Guru */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Guru</label>
            <select
              value={selectedGuru}
              onChange={(e) => setSelectedGuru(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
            >
              <option value="">Semua Guru</option>
              {guruList.map((g) => (
                <option key={g.id_guru} value={g.id_guru}>
                  {g.nama_guru}
                </option>
              ))}
            </select>
          </div>

          {/* Mapel */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Mata Pelajaran</label>
            <select
              value={selectedMapel}
              onChange={(e) => setSelectedMapel(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
            >
              <option value="">Semua Mapel</option>
              {mapelList.map((m) => (
                <option key={m.id_mapel} value={m.id_mapel}>
                  {m.nama_mapel}
                </option>
              ))}
            </select>
          </div>

          {/* Kelas */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Kelas</label>
            <select
              value={selectedKelas}
              onChange={(e) => setSelectedKelas(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
            >
              <option value="">Semua Kelas</option>
              {kelasList.map((k) => (
                <option key={k.id_kelas} value={k.id_kelas}>
                  {k.nama_kelas}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards (Section 9) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Total Penggunaan</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{totalPenggunaan} Jam</div>
          <p className="text-[11px] text-slate-500 mt-0.5">Bulan {selectedMonthName} {selectedYear}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Guru Teraktif</span>
            <Users className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-2 text-sm font-extrabold text-slate-900 truncate" title={topGuru[0]}>
            {topGuru[0]}
          </div>
          <p className="text-[11px] text-teal-700 font-bold mt-0.5">{topGuru[1]} Sesi Jam Pelajaran</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Mapel Terpopuler</span>
            <BookOpen className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-sm font-extrabold text-slate-900 truncate" title={topMapel[0]}>
            {topMapel[0]}
          </div>
          <p className="text-[11px] text-indigo-700 font-bold mt-0.5">{topMapel[1]} Sesi Pelajaran</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Kelas Pengguna Terbanyak</span>
            <GraduationCap className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 text-lg font-extrabold text-slate-900">{topKelas[0]}</div>
          <p className="text-[11px] text-blue-700 font-bold mt-0.5">{topKelas[1]} Sesi Jam Pelajaran</p>
        </div>
      </div>

      {/* Visual Charts (Section 9) */}
      <div className="print:hidden grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Penggunaan Berdasarkan Hari */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            Grafik Distribusi Penggunaan Berdasarkan Hari
          </h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dayDistribution}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} allowDecimals={false} />
                <Tooltip
                  formatter={(val: any) => [`${val} Jam`, 'Penggunaan']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="count" fill="#047857" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Penggunaan Berdasarkan Jam Pembelajaran */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            Grafik Distribusi Berdasarkan Jam Pembelajaran (1-8)
          </h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={periodDistribution}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} allowDecimals={false} />
                <Tooltip
                  formatter={(val: any) => [`${val} Sesi`, 'Frekuensi']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="count" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Printable Report Document (Official Kop Surat + Table + Signatures) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs print:p-0 print:border-none print:shadow-none space-y-6">
        
        {/* Kop Surat Sekolah */}
        <div className="border-b-2 border-slate-900 pb-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-bold text-sm">
              IT
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                {appSettings.namaSekolah}
              </h2>
              <p className="text-xs font-semibold text-slate-700">
                {appSettings.subNamaSekolah}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500">
            {appSettings.alamatSekolah} • Telp: {appSettings.teleponSekolah}
          </p>
          <div className="mt-3 pt-2 border-t border-slate-300 font-extrabold text-xs uppercase tracking-wider text-slate-900">
            LAPORAN REKAPITULASI PENGGUNAAN RUANGAN MULTIMEDIA
            <div className="text-[11px] font-normal text-slate-600">
              Periode: {selectedMonthName} {selectedYear}
            </div>
          </div>
        </div>

        {/* Report Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-300 border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-800 uppercase text-[10px] tracking-wider border-b border-slate-300 font-bold">
                <th className="py-2.5 px-3 w-10 text-center border-r border-slate-300">No</th>
                <th className="py-2.5 px-3 border-r border-slate-300">Tanggal</th>
                <th className="py-2.5 px-3 border-r border-slate-300">Hari</th>
                <th className="py-2.5 px-3 border-r border-slate-300">Jam Ke</th>
                <th className="py-2.5 px-3 border-r border-slate-300">Guru Pengajar</th>
                <th className="py-2.5 px-3 border-r border-slate-300">Mata Pelajaran</th>
                <th className="py-2.5 px-3 border-r border-slate-300">Kelas</th>
                <th className="py-2.5 px-3">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {monthlyData.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-6 text-center text-slate-400 italic">
                    Tidak ada jadwal tercatat pada bulan {selectedMonthName} {selectedYear}.
                  </td>
                </tr>
              ) : (
                monthlyData.map((item, idx) => (
                  <tr key={item.id_jadwal} className="hover:bg-slate-50">
                    <td className="py-2 px-3 text-center font-semibold text-slate-600 border-r border-slate-200">
                      {idx + 1}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap border-r border-slate-200">
                      {formatTanggalIndo(item.tanggal, false)}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-200">{item.hari}</td>
                    <td className="py-2 px-3 font-bold border-r border-slate-200">{item.jam_ke}</td>
                    <td className="py-2 px-3 font-medium border-r border-slate-200">{item.nama_guru}</td>
                    <td className="py-2 px-3 border-r border-slate-200">{item.nama_mapel}</td>
                    <td className="py-2 px-3 font-bold border-r border-slate-200">{item.nama_kelas}</td>
                    <td className="py-2 px-3 text-slate-600">{item.keterangan || '-'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Official Signatures for School Report */}
        <div className="pt-6 grid grid-cols-2 gap-8 text-xs text-center text-slate-800">
          <div>
            <p className="text-slate-600">Mengetahui,</p>
            <p className="font-semibold">Kepala Sekolah</p>
            <div className="h-16" />
            <p className="font-extrabold underline">{appSettings.namaKepalaSekolah}</p>
            <p className="text-[10px] text-slate-500 font-mono">NIP. {appSettings.nipKepalaSekolah}</p>
          </div>

          <div>
            <p className="text-slate-600">Turen, {formatTanggalIndo(new Date().toISOString().substring(0, 10), false)}</p>
            <p className="font-semibold">Penanggung Jawab Lab Multimedia</p>
            <div className="h-16" />
            <p className="font-extrabold underline">{appSettings.namaPenanggungJawabLab}</p>
            <p className="text-[10px] text-slate-500 font-mono">NIP. {appSettings.nipPenanggungJawabLab}</p>
          </div>
        </div>

      </div>
    </div>
  );
};
