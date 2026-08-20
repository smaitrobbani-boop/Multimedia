'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { BookOpen, Plus, Edit2, Trash2, X } from 'lucide-react';
import { MataPelajaran } from '@/types/schedule';

export const DataMapelView: React.FC = () => {
  const { mapelList, addMapel, updateMapel, deleteMapel } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMapel, setEditingMapel] = useState<MataPelajaran | null>(null);
  const [namaMapel, setNamaMapel] = useState('');
  const [kodeMapel, setKodeMapel] = useState('');

  const openAddModal = () => {
    setEditingMapel(null);
    setNamaMapel('');
    setKodeMapel('');
    setIsModalOpen(true);
  };

  const openEditModal = (mapel: MataPelajaran) => {
    setEditingMapel(mapel);
    setNamaMapel(mapel.nama_mapel);
    setKodeMapel(mapel.kode || '');
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaMapel.trim()) return;

    if (editingMapel) {
      updateMapel(editingMapel.id_mapel, {
        nama_mapel: namaMapel.trim(),
        kode: kodeMapel.trim() || undefined,
      });
    } else {
      addMapel({
        nama_mapel: namaMapel.trim(),
        kode: kodeMapel.trim() || undefined,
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
            <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-800">
              <BookOpen className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-extrabold text-slate-900">
              Master Data Mata Pelajaran
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Daftar kurikulum mata pelajaran praktikum dan multimedia sekolah.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-indigo-700 hover:bg-indigo-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Mata Pelajaran</span>
        </button>
      </div>

      {/* Grid of Subjects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mapelList.map((mapel) => (
          <div
            key={mapel.id_mapel}
            className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex items-center justify-between hover:border-indigo-300 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 flex items-center justify-center font-bold text-xs">
                {mapel.kode || 'MP'}
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">{mapel.nama_mapel}</h3>
                <p className="text-[10px] text-slate-500 font-mono">{mapel.id_mapel}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => openEditModal(mapel)}
                className="p-1.5 text-slate-500 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg"
                title="Edit Mapel"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => deleteMapel(mapel.id_mapel)}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                title="Hapus Mapel"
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
            <div className="bg-indigo-900 text-white p-5 flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingMapel ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-indigo-200 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Mata Pelajaran
                </label>
                <input
                  type="text"
                  required
                  value={namaMapel}
                  onChange={(e) => setNamaMapel(e.target.value)}
                  placeholder="Contoh: Informatika, Bahasa Arab, Fisika Lab"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-600 focus:bg-white font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kode Singkatan (Opsional)
                </label>
                <input
                  type="text"
                  value={kodeMapel}
                  onChange={(e) => setKodeMapel(e.target.value)}
                  placeholder="Contoh: INF, ENG, BIO, DKV"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-600 focus:bg-white uppercase font-mono"
                />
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
                  className="px-4 py-2 bg-indigo-700 hover:bg-indigo-800 text-white rounded-xl text-xs font-bold shadow-xs"
                >
                  Simpan Mapel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
