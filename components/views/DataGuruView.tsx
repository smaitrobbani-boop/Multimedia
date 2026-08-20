'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Users,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  Download,
  Upload,
  Phone,
  CheckCircle2,
  XCircle,
  X,
  FileText,
  Sparkles,
} from 'lucide-react';
import { Guru } from '@/types/schedule';

export const DataGuruView: React.FC = () => {
  const { guruList, addGuru, updateGuru, deleteGuru, importGuruList, mapelList, showToast } =
    useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterMapel, setFilterMapel] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [editingGuru, setEditingGuru] = useState<Guru | null>(null);

  // Form states
  const [namaGuru, setNamaGuru] = useState('');
  const [nip, setNip] = useState('');
  const [mataPelajaran, setMataPelajaran] = useState('');
  const [nomorWhatsapp, setNomorWhatsapp] = useState('');
  const [status, setStatus] = useState<'Aktif' | 'Tidak Aktif'>('Aktif');

  // Import raw text
  const [importText, setImportText] = useState('');

  // Filtered teachers
  const filteredGuru = useMemo(() => {
    return guruList.filter((g) => {
      const matchSearch =
        searchTerm === '' ||
        g.nama_guru.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.nip.includes(searchTerm) ||
        g.mata_pelajaran.toLowerCase().includes(searchTerm.toLowerCase());

      const matchMapel = !filterMapel || g.mata_pelajaran.toLowerCase().includes(filterMapel.toLowerCase());
      const matchStatus = filterStatus === 'all' || g.status === filterStatus;

      return matchSearch && matchMapel && matchStatus;
    });
  }, [guruList, searchTerm, filterMapel, filterStatus]);

  const openAddModal = () => {
    setEditingGuru(null);
    setNamaGuru('');
    setNip('');
    setMataPelajaran(mapelList[0]?.nama_mapel || 'Informatika');
    setNomorWhatsapp('');
    setStatus('Aktif');
    setIsModalOpen(true);
  };

  const openEditModal = (guru: Guru) => {
    setEditingGuru(guru);
    setNamaGuru(guru.nama_guru);
    setNip(guru.nip);
    setMataPelajaran(guru.mata_pelajaran);
    setNomorWhatsapp(guru.nomor_whatsapp || '');
    setStatus(guru.status);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaGuru.trim()) return;

    if (editingGuru) {
      updateGuru(editingGuru.id_guru, {
        nama_guru: namaGuru.trim(),
        nip: nip.trim(),
        mata_pelajaran: mataPelajaran.trim(),
        nomor_whatsapp: nomorWhatsapp.trim(),
        status,
      });
    } else {
      addGuru({
        nama_guru: namaGuru.trim(),
        nip: nip.trim(),
        mata_pelajaran: mataPelajaran.trim(),
        nomor_whatsapp: nomorWhatsapp.trim(),
        status,
      });
    }
    setIsModalOpen(false);
  };

  const handleExportCSV = () => {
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
    link.setAttribute('download', `Database_Guru_Albashiroh_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('success', 'Export Sukses', 'Database guru berhasil diekspor.');
  };

  const handleProcessImport = () => {
    if (!importText.trim()) return;
    const lines = importText.trim().split('\n');
    const parsed: Omit<Guru, 'id_guru'>[] = [];

    lines.forEach((line) => {
      const parts = line.split(',').map((p) => p.trim().replace(/^"|"$/g, ''));
      if (parts.length >= 2 && parts[0].toLowerCase() !== 'nama guru') {
        parsed.push({
          nama_guru: parts[0],
          nip: parts[1] || '-',
          mata_pelajaran: parts[2] || 'Umum',
          nomor_whatsapp: parts[3] || '',
          status: (parts[4] === 'Tidak Aktif' ? 'Tidak Aktif' : 'Aktif') as any,
        });
      }
    });

    if (parsed.length > 0) {
      importGuruList(parsed);
      setImportText('');
      setIsImportOpen(false);
    } else {
      showToast('error', 'Format Salah', 'Pastikan format data sesuai contoh (Nama, NIP, Mapel, WA, Status).');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-teal-100 text-teal-800">
              <Users className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-extrabold text-slate-900">
              Master Data Guru & Pengajar
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Database utama guru SMA - SMP IT Albashiroh Turen sebagai referensi pemesanan lab.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={openAddModal}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Guru Baru</span>
          </button>
          <button
            onClick={() => setIsImportOpen(true)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import CSV</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari nama guru, NIP, atau mata pelajaran..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800"
          >
            <option value="all">Semua Status</option>
            <option value="Aktif">Aktif</option>
            <option value="Tidak Aktif">Tidak Aktif</option>
          </select>
        </div>
      </div>

      {/* Teachers Grid / Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-600 uppercase text-[10px] tracking-wider border-b border-slate-200 font-bold">
                <th className="py-3 px-4 w-12 text-center">No</th>
                <th className="py-3 px-4">Nama Guru</th>
                <th className="py-3 px-4">NIP / No Identitas</th>
                <th className="py-3 px-4">Mata Pelajaran Utama</th>
                <th className="py-3 px-4">Kontak WhatsApp</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredGuru.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 italic">
                    Tidak ditemukan data guru.
                  </td>
                </tr>
              ) : (
                filteredGuru.map((guru, idx) => (
                  <tr key={guru.id_guru} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 text-center font-semibold text-slate-400">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-extrabold text-slate-900 block text-xs">
                        {guru.nama_guru}
                      </span>
                      <span className="text-[10px] text-slate-500">{guru.id_guru}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">
                      {guru.nip || '-'}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded-md font-semibold text-[11px]">
                        {guru.mata_pelajaran}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {guru.nomor_whatsapp ? (
                        <a
                          href={`https://wa.me/${guru.nomor_whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-semibold"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{guru.nomor_whatsapp}</span>
                        </a>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          guru.status === 'Aktif'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {guru.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(guru)}
                          className="p-1.5 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg"
                          title="Edit Guru"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteGuru(guru.id_guru)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                          title="Hapus Guru"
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
      </div>

      {/* Add / Edit Guru Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in">
            <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-teal-300" />
                <h3 className="font-bold text-sm">
                  {editingGuru ? 'Edit Data Guru' : 'Tambah Guru Baru'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-teal-200 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap Guru (dengan Gelar)
                </label>
                <input
                  type="text"
                  required
                  value={namaGuru}
                  onChange={(e) => setNamaGuru(e.target.value)}
                  placeholder="Contoh: Ust. Ahmad Fauzi, S.Kom"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  NIP / Nomor Identitas Guru
                </label>
                <input
                  type="text"
                  value={nip}
                  onChange={(e) => setNip(e.target.value)}
                  placeholder="Contoh: 198804202015031002"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mata Pelajaran Utama
                </label>
                <input
                  type="text"
                  required
                  value={mataPelajaran}
                  onChange={(e) => setMataPelajaran(e.target.value)}
                  placeholder="Contoh: Informatika, Bahasa Inggris, dll."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor WhatsApp (Opsional)
                </label>
                <input
                  type="text"
                  value={nomorWhatsapp}
                  onChange={(e) => setNomorWhatsapp(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Status Keaktifan
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-600 focus:bg-white"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Tidak Aktif">Tidak Aktif</option>
                </select>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold shadow-xs"
                >
                  Simpan Data Guru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import CSV Modal */}
      {isImportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm">Import Data Guru (CSV / Format Teks)</h3>
              </div>
              <button
                onClick={() => setIsImportOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-slate-700 leading-relaxed">
                <p className="font-bold mb-1">Format per baris (Pisahkan dengan koma):</p>
                <code className="text-[11px] text-emerald-800 font-mono block">
                  Nama Guru, NIP, Mata Pelajaran, No WhatsApp, Status
                </code>
                <p className="text-[10px] text-slate-500 mt-1">
                  Contoh: Ust. Zaid Abdullah, 19930101, Fiqih Digital, 08129999888, Aktif
                </p>
              </div>

              <textarea
                rows={6}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder="Tempelkan baris CSV di sini..."
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsImportOpen(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleProcessImport}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs"
                >
                  Proses Import
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
