'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import {
  History,
  Search,
  Filter,
  Trash2,
  CheckCircle,
  XCircle,
  Calendar,
  User,
  GraduationCap,
  BookOpen,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react';
import { formatTanggalIndo } from '@/lib/dateUtils';
import { StatusJadwal } from '@/types/schedule';

export const RiwayatJadwalView: React.FC = () => {
  const { jadwalList, guruList, kelasList, mapelList, updateStatusJadwal, deleteJadwal, showToast } =
    useApp();

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGuru, setSelectedGuru] = useState('');
  const [selectedKelas, setSelectedKelas] = useState('');
  const [selectedMapel, setSelectedMapel] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedMonth, setSelectedMonth] = useState(''); // YYYY-MM

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filtered dataset
  const filteredJadwal = useMemo(() => {
    return jadwalList.filter((item) => {
      const matchSearch =
        searchTerm === '' ||
        item.nama_guru.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.nama_mapel.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.nama_kelas.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.keterangan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tanggal.includes(searchTerm);

      const matchGuru = !selectedGuru || item.id_guru === selectedGuru;
      const matchKelas = !selectedKelas || item.id_kelas === selectedKelas;
      const matchMapel = !selectedMapel || item.id_mapel === selectedMapel;
      const matchStatus = selectedStatus === 'all' || item.status === selectedStatus;
      const matchMonth = !selectedMonth || item.tanggal.startsWith(selectedMonth);

      return matchSearch && matchGuru && matchKelas && matchMapel && matchStatus && matchMonth;
    });
  }, [jadwalList, searchTerm, selectedGuru, selectedKelas, selectedMapel, selectedStatus, selectedMonth]);

  const totalPages = Math.ceil(filteredJadwal.length / itemsPerPage) || 1;
  const paginatedData = filteredJadwal.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleExportCSV = () => {
    if (filteredJadwal.length === 0) {
      showToast('warning', 'Data Kosong', 'Tidak ada data riwayat untuk diekspor.');
      return;
    }

    const headers = ['No', 'ID Jadwal', 'Tanggal', 'Hari', 'Jam Ke', 'Guru', 'Mata Pelajaran', 'Kelas', 'Keterangan', 'Status'];
    const rows = filteredJadwal.map((j, idx) => [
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
    link.setAttribute('download', `Riwayat_Jadwal_Multimedia_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('success', 'Export Berhasil', 'Data riwayat berhasil diekspor ke CSV/Excel.');
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedGuru('');
    setSelectedKelas('');
    setSelectedMapel('');
    setSelectedStatus('all');
    setSelectedMonth('');
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
              <History className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-extrabold text-slate-900">
              Riwayat Penggunaan Ruang Multimedia
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Seluruh data pencatatan jadwal dan riwayat aktivitas pemakaian lab multimedia.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Riwayat CSV</span>
        </button>
      </div>

      {/* Filter Panel */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Filter className="w-4 h-4 text-emerald-700" />
            <span>Pencarian & Filter Riwayat</span>
          </div>
          <button
            onClick={resetFilters}
            className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
          >
            Reset Filter
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
          {/* Keyword Search */}
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Pencarian</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Cari guru, kelas, mapel..."
                className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>
          </div>

          {/* Filter Bulan */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Bulan</label>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => {
                setSelectedMonth(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
            />
          </div>

          {/* Filter Guru */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Guru</label>
            <select
              value={selectedGuru}
              onChange={(e) => {
                setSelectedGuru(e.target.value);
                setCurrentPage(1);
              }}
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

          {/* Filter Kelas */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Kelas</label>
            <select
              value={selectedKelas}
              onChange={(e) => {
                setSelectedKelas(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
            >
              <option value="">Semua Kelas</option>
              {kelasList.map((k) => (
                <option key={k.id_kelas} value={k.id_kelas}>
                  {k.nama_kelas} ({k.tingkat})
                </option>
              ))}
            </select>
          </div>

          {/* Filter Status */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
            >
              <option value="all">Semua Status</option>
              <option value="Terjadwal">Terjadwal</option>
              <option value="Selesai">Selesai</option>
              <option value="Dibatalkan">Dibatalkan</option>
            </select>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-600 uppercase text-[10px] tracking-wider border-b border-slate-200 font-bold">
                <th className="py-3 px-4 w-12 text-center">No</th>
                <th className="py-3 px-4">Tanggal & Hari</th>
                <th className="py-3 px-4">Jam Ke</th>
                <th className="py-3 px-4">Nama Guru</th>
                <th className="py-3 px-4">Mata Pelajaran</th>
                <th className="py-3 px-4">Kelas</th>
                <th className="py-3 px-4">Keterangan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-400 italic">
                    Tidak ditemukan data riwayat jadwal yang sesuai dengan filter.
                  </td>
                </tr>
              ) : (
                paginatedData.map((item, idx) => (
                  <tr key={item.id_jadwal} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 text-center font-semibold text-slate-500">
                      {(currentPage - 1) * itemsPerPage + idx + 1}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-bold text-slate-900">{formatTanggalIndo(item.tanggal, false)}</span>
                      <span className="text-[10px] text-slate-500 block">{item.hari}</span>
                    </td>
                    <td className="py-3 px-4 font-extrabold text-emerald-800 whitespace-nowrap">
                      {item.jam_ke}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-800">
                      {item.nama_guru}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {item.nama_mapel}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-extrabold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                        {item.nama_kelas}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600 max-w-xs truncate" title={item.keterangan}>
                      {item.keterangan || '-'}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'Selesai'
                            ? 'bg-slate-200 text-slate-800'
                            : item.status === 'Dibatalkan'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        {item.status === 'Terjadwal' && (
                          <button
                            onClick={() => updateStatusJadwal(item.id_jadwal, 'Selesai')}
                            className="p-1.5 text-emerald-700 hover:bg-emerald-50 rounded-lg"
                            title="Tandai Selesai"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        {item.status !== 'Dibatalkan' && (
                          <button
                            onClick={() => updateStatusJadwal(item.id_jadwal, 'Dibatalkan')}
                            className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"
                            title="Batalkan Jadwal"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => deleteJadwal(item.id_jadwal)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                          title="Hapus Jadwal"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 bg-slate-50/50">
          <span>
            Menampilkan <strong>{paginatedData.length}</strong> dari <strong>{filteredJadwal.length}</strong> jadwal
          </span>

          <div className="flex items-center gap-1">
            <button
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-bold">
              Hal {currentPage} dari {totalPages}
            </span>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
