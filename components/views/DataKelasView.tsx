'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  GraduationCap,
  Plus,
  Edit2,
  Trash2,
  X,
  Sparkles,
  School,
} from 'lucide-react';
import { Kelas } from '@/types/schedule';

export const DataKelasView: React.FC = () => {
  const { kelasList, addKelas, updateKelas, deleteKelas } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingKelas, setEditingKelas] = useState<Kelas | null>(null);
  const [namaKelas, setNamaKelas] = useState('');
  const [tingkat, setTingkat] = useState<'SMP' | 'SMA'>('SMP');
  const [filterTingkat, setFilterTingkat] = useState<string>('all');

  const filteredKelas = kelasList.filter((k) =>
    filterTingkat === 'all' ? true : k.tingkat === filterTingkat
  );

  const openAddModal = () => {
    setEditingKelas(null);
    setNamaKelas('');
    setTingkat('SMP');
    setIsModalOpen(true);
  };

  const openEditModal = (kelas: Kelas) => {
    setEditingKelas(kelas);
    setNamaKelas(kelas.nama_kelas);
    setTingkat(kelas.tingkat);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaKelas.trim()) return;

    if (editingKelas) {
      updateKelas(editingKelas.id_kelas, {
        nama_kelas: namaKelas.trim(),
        tingkat,
      });
    } else {
      addKelas({
        nama_kelas: namaKelas.trim(),
        tingkat,
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-100 text-blue-800">
              <GraduationCap className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-extrabold text-slate-900">
              Master Data Kelas (SMP & SMA IT)
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Pengelolaan rombongan belajar yang memiliki hak akses penggunaan Ruang Multimedia.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kelas Baru</span>
        </button>
      </div>

      {/* Filter by Level */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilterTingkat('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            filterTingkat === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Semua Kelas ({kelasList.length})
        </button>
        <button
          onClick={() => setFilterTingkat('SMP')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            filterTingkat === 'SMP'
              ? 'bg-blue-700 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          SMP IT ({kelasList.filter((k) => k.tingkat === 'SMP').length})
        </button>
        <button
          onClick={() => setFilterTingkat('SMA')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            filterTingkat === 'SMA'
              ? 'bg-emerald-700 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          SMA IT ({kelasList.filter((k) => k.tingkat === 'SMA').length})
        </button>
      </div>

      {/* Grid of Classes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredKelas.map((kelas) => (
          <div
            key={kelas.id_kelas}
            className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex items-center justify-between hover:border-blue-300 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs ${
                  kelas.tingkat === 'SMP'
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                {kelas.tingkat}
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">{kelas.nama_kelas}</h3>
                <p className="text-[10px] text-slate-500 font-medium">{kelas.id_kelas} • Tingkat {kelas.tingkat} IT</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => openEditModal(kelas)}
                className="p-1.5 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg"
                title="Edit Kelas"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => deleteKelas(kelas.id_kelas)}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                title="Hapus Kelas"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in">
            <div className="bg-blue-900 text-white p-5 flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingKelas ? 'Edit Data Kelas' : 'Tambah Kelas Baru'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-blue-200 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Kelas
                </label>
                <input
                  type="text"
                  required
                  value={namaKelas}
                  onChange={(e) => setNamaKelas(e.target.value)}
                  placeholder="Contoh: VII A, VIII B, X A, XI MIPA"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-600 focus:bg-white font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tingkat Satuan Pendidikan
                </label>
                <select
                  value={tingkat}
                  onChange={(e) => setTingkat(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-600 focus:bg-white"
                >
                  <option value="SMP">SMP IT ALBASHIROH</option>
                  <option value="SMA">SMA IT ALBASHIROH</option>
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
                  className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-xs"
                >
                  Simpan Kelas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
