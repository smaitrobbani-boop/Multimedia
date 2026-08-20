'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  User,
  Guru,
  Kelas,
  MataPelajaran,
  JadwalMultimedia,
  AppSettings,
  JamKe,
  Hari,
  StatusJadwal,
  DAFTAR_JAM,
} from '@/types/schedule';
import {
  INITIAL_APP_SETTINGS,
  INITIAL_GURU,
  INITIAL_KELAS,
  INITIAL_MAPEL,
  generateInitialJadwal,
} from '@/lib/initialData';
import { getHariFromDate, getTodayDateString } from '@/lib/dateUtils';

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}

interface ConflictResult {
  hasConflict: boolean;
  existingJadwal?: JadwalMultimedia;
  message?: string;
}

interface PreFillData {
  tanggal?: string;
  jam_ke?: JamKe;
}

interface AppContextType {
  // Auth
  currentUser: User;
  isAdmin: boolean;
  isGuru: boolean;
  loginAdmin: (username: string, pass: string) => boolean;
  loginGuru: (id_guru: string) => boolean;
  logout: () => void;
  setUserDirectly: (user: User) => void;

  // Master Data
  guruList: Guru[];
  kelasList: Kelas[];
  mapelList: MataPelajaran[];
  addGuru: (guru: Omit<Guru, 'id_guru'>) => Guru;
  updateGuru: (id: string, guru: Partial<Guru>) => void;
  deleteGuru: (id: string) => void;
  importGuruList: (newList: Omit<Guru, 'id_guru'>[]) => number;

  addKelas: (kelas: Omit<Kelas, 'id_kelas'>) => Kelas;
  updateKelas: (id: string, kelas: Partial<Kelas>) => void;
  deleteKelas: (id: string) => void;

  addMapel: (mapel: Omit<MataPelajaran, 'id_mapel'>) => MataPelajaran;
  updateMapel: (id: string, mapel: Partial<MataPelajaran>) => void;
  deleteMapel: (id: string) => void;

  // Schedules
  jadwalList: JadwalMultimedia[];
  addJadwal: (data: {
    tanggal: string;
    jam_ke: JamKe;
    id_guru: string;
    id_mapel: string;
    id_kelas: string;
    keterangan: string;
    status?: StatusJadwal;
  }) => { success: boolean; conflict?: JadwalMultimedia; message?: string; newJadwal?: JadwalMultimedia };
  updateJadwal: (
    id: string,
    data: {
      tanggal: string;
      jam_ke: JamKe;
      id_guru: string;
      id_mapel: string;
      id_kelas: string;
      keterangan: string;
      status?: StatusJadwal;
    }
  ) => { success: boolean; conflict?: JadwalMultimedia; message?: string };
  deleteJadwal: (id: string) => void;
  updateStatusJadwal: (id: string, status: StatusJadwal) => void;

  // Conflict & Availability
  checkConflict: (tanggal: string, jam_ke: JamKe, excludeId?: string) => ConflictResult;
  getAvailablePeriods: (tanggal: string, excludeId?: string) => JamKe[];

  // App Settings
  appSettings: AppSettings;
  updateAppSettings: (newSettings: Partial<AppSettings>) => void;
  resetToDefaultData: () => void;

  // Navigation & UI
  activeTab: string;
  setActiveTab: (tab: string) => void;
  preFillData: PreFillData | null;
  setPreFillData: (data: PreFillData | null) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (type: 'success' | 'error' | 'warning' | 'info', title: string, message: string) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_ADMIN: User = {
  id: 'usr-admin',
  nama: 'Administrator Lab',
  username: 'admin',
  role: 'admin',
  email: 'admin@albashiroh.sch.id',
};

const STORAGE_KEYS = {
  GURU: 'albashiroh_multimedia_guru_v2',
  KELAS: 'albashiroh_multimedia_kelas_v2',
  MAPEL: 'albashiroh_multimedia_mapel_v2',
  JADWAL: 'albashiroh_multimedia_jadwal_v2',
  SETTINGS: 'albashiroh_multimedia_settings_v2',
  USER: 'albashiroh_multimedia_user_v2',
};

let toastCounter = 0;
const generateToastId = () => {
  toastCounter += 1;
  return `toast-${toastCounter}`;
};

const getInitialStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(() =>
    getInitialStorage(STORAGE_KEYS.USER, DEFAULT_ADMIN)
  );
  const [guruList, setGuruList] = useState<Guru[]>(() =>
    getInitialStorage(STORAGE_KEYS.GURU, INITIAL_GURU)
  );
  const [kelasList, setKelasList] = useState<Kelas[]>(() =>
    getInitialStorage(STORAGE_KEYS.KELAS, INITIAL_KELAS)
  );
  const [mapelList, setMapelList] = useState<MataPelajaran[]>(() =>
    getInitialStorage(STORAGE_KEYS.MAPEL, INITIAL_MAPEL)
  );
  const [jadwalList, setJadwalList] = useState<JadwalMultimedia[]>(() => {
    const stored = getInitialStorage<JadwalMultimedia[] | null>(STORAGE_KEYS.JADWAL, null);
    if (stored && stored.length > 0) return stored;
    return generateInitialJadwal();
  });
  const [appSettings, setAppSettings] = useState<AppSettings>(() =>
    getInitialStorage(STORAGE_KEYS.SETTINGS, INITIAL_APP_SETTINGS)
  );
  
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [preFillData, setPreFillData] = useState<PreFillData | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Save changes to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.GURU, JSON.stringify(guruList));
    } catch (e) { console.error(e); }
  }, [guruList]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.KELAS, JSON.stringify(kelasList));
    } catch (e) { console.error(e); }
  }, [kelasList]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.MAPEL, JSON.stringify(mapelList));
    } catch (e) { console.error(e); }
  }, [mapelList]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.JADWAL, JSON.stringify(jadwalList));
    } catch (e) { console.error(e); }
  }, [jadwalList]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(appSettings));
    } catch (e) { console.error(e); }
  }, [appSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    } catch (e) { console.error(e); }
  }, [currentUser]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Toast Helper
  const showToast = useCallback(
    (type: 'success' | 'error' | 'warning' | 'info', title: string, message: string) => {
      const id = generateToastId();
      const newToast: ToastMessage = { id, type, title, message };
      setToasts((prev) => [...prev, newToast]);

      setTimeout(() => {
        removeToast(id);
      }, 4500);
    },
    [removeToast]
  );

  // Auth methods
  const loginAdmin = (username: string, pass: string): boolean => {
    if (username === 'admin' && pass === '12345') {
      const adminUser: User = {
        id: 'usr-admin',
        nama: 'Administrator Lab',
        username: 'admin',
        role: 'admin',
        email: 'admin@albashiroh.sch.id',
      };
      setCurrentUser(adminUser);
      showToast('success', 'Login Berhasil', 'Selamat datang Administrator SMA-SMP IT Albashiroh Turen.');
      return true;
    } else {
      showToast('error', 'Login Gagal', 'Username atau Password salah! (Default: admin / 12345)');
      return false;
    }
  };

  const loginGuru = (id_guru: string): boolean => {
    const guru = guruList.find((g) => g.id_guru === id_guru);
    if (!guru) {
      showToast('error', 'Login Gagal', 'Data guru tidak ditemukan.');
      return false;
    }
    const guruUser: User = {
      id: `usr-${guru.id_guru}`,
      nama: guru.nama_guru,
      username: guru.nip || guru.id_guru,
      role: 'guru',
      id_guru: guru.id_guru,
      email: `${guru.nama_guru.toLowerCase().replace(/[^a-z]/g, '')}@albashiroh.sch.id`,
    };
    setCurrentUser(guruUser);
    showToast('success', 'Masuk sebagai Guru', `Selamat datang, ${guru.nama_guru}`);
    return true;
  };

  const logout = () => {
    const publicUser: User = {
      id: 'usr-viewer',
      nama: 'Tamu / Guru (Mode Publik)',
      username: 'guest',
      role: 'viewer',
    };
    setCurrentUser(publicUser);
    showToast('info', 'Keluar Sesi', 'Anda sekarang berada dalam mode tampilan publik / guru.');
  };

  const setUserDirectly = (user: User) => {
    setCurrentUser(user);
  };

  // Master Data Methods
  const addGuru = (data: Omit<Guru, 'id_guru'>): Guru => {
    const nextId = `GUR-${String(guruList.length + 1).padStart(3, '0')}`;
    const newGuru: Guru = {
      id_guru: nextId,
      ...data,
    };
    setGuruList((prev) => [newGuru, ...prev]);
    showToast('success', 'Guru Ditambahkan', `Data ${data.nama_guru} berhasil disimpan.`);
    return newGuru;
  };

  const updateGuru = (id: string, data: Partial<Guru>) => {
    setGuruList((prev) =>
      prev.map((g) => {
        if (g.id_guru === id) {
          return { ...g, ...data };
        }
        return g;
      })
    );
    // Also sync existing schedules with updated guru name if changed
    if (data.nama_guru) {
      setJadwalList((prev) =>
        prev.map((j) => (j.id_guru === id ? { ...j, nama_guru: data.nama_guru! } : j))
      );
    }
    showToast('success', 'Guru Diperbarui', 'Data guru berhasil diperbarui.');
  };

  const deleteGuru = (id: string) => {
    const target = guruList.find((g) => g.id_guru === id);
    setGuruList((prev) => prev.filter((g) => g.id_guru !== id));
    showToast('info', 'Guru Dihapus', `Data guru ${target?.nama_guru || id} telah dihapus.`);
  };

  const importGuruList = (newList: Omit<Guru, 'id_guru'>[]): number => {
    let count = 0;
    const added: Guru[] = [];
    newList.forEach((item, idx) => {
      const nextId = `GUR-${String(guruList.length + count + 1 + idx).padStart(3, '0')}`;
      added.push({
        id_guru: nextId,
        ...item,
      });
      count++;
    });
    setGuruList((prev) => [...prev, ...added]);
    showToast('success', 'Import Berhasil', `${count} data guru berhasil diimpor.`);
    return count;
  };

  const addKelas = (data: Omit<Kelas, 'id_kelas'>): Kelas => {
    const nextId = `KLS-${String(kelasList.length + 1).padStart(2, '0')}`;
    const newKelas: Kelas = {
      id_kelas: nextId,
      ...data,
    };
    setKelasList((prev) => [...prev, newKelas]);
    showToast('success', 'Kelas Ditambahkan', `Kelas ${data.nama_kelas} berhasil ditambahkan.`);
    return newKelas;
  };

  const updateKelas = (id: string, data: Partial<Kelas>) => {
    setKelasList((prev) => prev.map((k) => (k.id_kelas === id ? { ...k, ...data } : k)));
    if (data.nama_kelas) {
      setJadwalList((prev) =>
        prev.map((j) => (j.id_kelas === id ? { ...j, nama_kelas: data.nama_kelas! } : j))
      );
    }
    showToast('success', 'Kelas Diperbarui', 'Data kelas berhasil disimpan.');
  };

  const deleteKelas = (id: string) => {
    setKelasList((prev) => prev.filter((k) => k.id_kelas !== id));
    showToast('info', 'Kelas Dihapus', 'Data kelas telah dihapus.');
  };

  const addMapel = (data: Omit<MataPelajaran, 'id_mapel'>): MataPelajaran => {
    const nextId = `MP-${String(mapelList.length + 1).padStart(2, '0')}`;
    const newMapel: MataPelajaran = {
      id_mapel: nextId,
      ...data,
    };
    setMapelList((prev) => [...prev, newMapel]);
    showToast('success', 'Mata Pelajaran Ditambahkan', `Mata pelajaran ${data.nama_mapel} berhasil disimpan.`);
    return newMapel;
  };

  const updateMapel = (id: string, data: Partial<MataPelajaran>) => {
    setMapelList((prev) => prev.map((m) => (m.id_mapel === id ? { ...m, ...data } : m)));
    if (data.nama_mapel) {
      setJadwalList((prev) =>
        prev.map((j) => (j.id_mapel === id ? { ...j, nama_mapel: data.nama_mapel! } : j))
      );
    }
    showToast('success', 'Mata Pelajaran Diperbarui', 'Data mata pelajaran berhasil diperbarui.');
  };

  const deleteMapel = (id: string) => {
    setMapelList((prev) => prev.filter((m) => m.id_mapel !== id));
    showToast('info', 'Mata Pelajaran Dihapus', 'Data mata pelajaran telah dihapus.');
  };

  // Conflict Checking
  const checkConflict = (tanggal: string, jam_ke: JamKe, excludeId?: string): ConflictResult => {
    const clash = jadwalList.find(
      (j) =>
        j.tanggal === tanggal &&
        j.jam_ke === jam_ke &&
        j.status !== 'Dibatalkan' &&
        (!excludeId || j.id_jadwal !== excludeId)
    );

    if (clash) {
      return {
        hasConflict: true,
        existingJadwal: clash,
        message: `${jam_ke} pada hari/tanggal ${clash.hari}, ${clash.tanggal} sudah digunakan oleh ${clash.nama_guru} (${clash.nama_mapel}) untuk kelas ${clash.nama_kelas}. Silakan pilih jam pembelajaran lainnya.`,
      };
    }

    return { hasConflict: false };
  };

  const getAvailablePeriods = (tanggal: string, excludeId?: string): JamKe[] => {
    const bookedPeriods = new Set(
      jadwalList
        .filter(
          (j) =>
            j.tanggal === tanggal &&
            j.status !== 'Dibatalkan' &&
            (!excludeId || j.id_jadwal !== excludeId)
        )
        .map((j) => j.jam_ke)
    );

    return DAFTAR_JAM.filter((jam) => !bookedPeriods.has(jam));
  };

  // Schedule Management
  const addJadwal = (data: {
    tanggal: string;
    jam_ke: JamKe;
    id_guru: string;
    id_mapel: string;
    id_kelas: string;
    keterangan: string;
    status?: StatusJadwal;
  }) => {
    // 1. Conflict validation (STRICT ANTI-COLLISION)
    const conflict = checkConflict(data.tanggal, data.jam_ke);
    if (conflict.hasConflict && conflict.existingJadwal) {
      showToast(
        'error',
        'Bentrokan Jadwal Terdeteksi!',
        conflict.message || 'Ruangan Multimedia sudah digunakan pada waktu tersebut.'
      );
      return {
        success: false,
        conflict: conflict.existingJadwal,
        message: conflict.message,
      };
    }

    const guru = guruList.find((g) => g.id_guru === data.id_guru);
    const mapel = mapelList.find((m) => m.id_mapel === data.id_mapel);
    const kelas = kelasList.find((k) => k.id_kelas === data.id_kelas);
    const hari = getHariFromDate(data.tanggal);

    const newId = `JAD-${String(jadwalList.length + 1).padStart(4, '0')}`;
    const now = new Date().toISOString();

    const newJadwal: JadwalMultimedia = {
      id_jadwal: newId,
      tanggal: data.tanggal,
      hari: hari,
      jam_ke: data.jam_ke,
      id_guru: data.id_guru,
      nama_guru: guru ? guru.nama_guru : 'Guru Terpilih',
      id_mapel: data.id_mapel,
      nama_mapel: mapel ? mapel.nama_mapel : 'Mata Pelajaran',
      id_kelas: data.id_kelas,
      nama_kelas: kelas ? kelas.nama_kelas : 'Kelas',
      keterangan: data.keterangan || 'Pembelajaran Multimedia',
      status: data.status || 'Terjadwal',
      created_at: now,
      updated_at: now,
      created_by: currentUser.nama,
    };

    setJadwalList((prev) => [newJadwal, ...prev]);
    showToast(
      'success',
      'Jadwal Berhasil Dibuat!',
      `Ruang Multimedia berhasil dipesan untuk ${newJadwal.nama_kelas} (${newJadwal.jam_ke}).`
    );

    return {
      success: true,
      newJadwal,
    };
  };

  const updateJadwal = (
    id: string,
    data: {
      tanggal: string;
      jam_ke: JamKe;
      id_guru: string;
      id_mapel: string;
      id_kelas: string;
      keterangan: string;
      status?: StatusJadwal;
    }
  ) => {
    // Conflict check excluding current record
    const conflict = checkConflict(data.tanggal, data.jam_ke, id);
    if (conflict.hasConflict && conflict.existingJadwal) {
      showToast(
        'error',
        'Gagal Mengubah Jadwal (Bentrok)',
        conflict.message || 'Ruangan Multimedia telah terisi pada waktu yang dipilih.'
      );
      return {
        success: false,
        conflict: conflict.existingJadwal,
        message: conflict.message,
      };
    }

    const guru = guruList.find((g) => g.id_guru === data.id_guru);
    const mapel = mapelList.find((m) => m.id_mapel === data.id_mapel);
    const kelas = kelasList.find((k) => k.id_kelas === data.id_kelas);
    const hari = getHariFromDate(data.tanggal);
    const now = new Date().toISOString();

    setJadwalList((prev) =>
      prev.map((j) => {
        if (j.id_jadwal === id) {
          return {
            ...j,
            tanggal: data.tanggal,
            hari: hari,
            jam_ke: data.jam_ke,
            id_guru: data.id_guru,
            nama_guru: guru ? guru.nama_guru : j.nama_guru,
            id_mapel: data.id_mapel,
            nama_mapel: mapel ? mapel.nama_mapel : j.nama_mapel,
            id_kelas: data.id_kelas,
            nama_kelas: kelas ? kelas.nama_kelas : j.nama_kelas,
            keterangan: data.keterangan,
            status: data.status || j.status,
            updated_at: now,
          };
        }
        return j;
      })
    );

    showToast('success', 'Jadwal Diperbarui', 'Perubahan jadwal penggunaan ruangan telah disimpan.');
    return { success: true };
  };

  const deleteJadwal = (id: string) => {
    setJadwalList((prev) => prev.filter((j) => j.id_jadwal !== id));
    showToast('info', 'Jadwal Dihapus', 'Jadwal penggunaan ruangan telah dihapus dari sistem.');
  };

  const updateStatusJadwal = (id: string, status: StatusJadwal) => {
    setJadwalList((prev) =>
      prev.map((j) => (j.id_jadwal === id ? { ...j, status, updated_at: new Date().toISOString() } : j))
    );
    showToast('info', 'Status Diperbarui', `Status jadwal diubah menjadi ${status}.`);
  };

  const updateAppSettings = (newSettings: Partial<AppSettings>) => {
    setAppSettings((prev) => ({ ...prev, ...newSettings }));
    showToast('success', 'Pengaturan Disimpan', 'Konfigurasi sekolah dan lab multimedia berhasil diperbarui.');
  };

  const resetToDefaultData = () => {
    setGuruList(INITIAL_GURU);
    setKelasList(INITIAL_KELAS);
    setMapelList(INITIAL_MAPEL);
    const initialSchedules = generateInitialJadwal();
    setJadwalList(initialSchedules);
    setAppSettings(INITIAL_APP_SETTINGS);
    setCurrentUser(DEFAULT_ADMIN);
    showToast('info', 'Reset Berhasil', 'Data aplikasi telah dikembalikan ke pengaturan awal.');
  };

  const isAdmin = currentUser.role === 'admin';
  const isGuru = currentUser.role === 'guru';

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAdmin,
        isGuru,
        loginAdmin,
        loginGuru,
        logout,
        setUserDirectly,

        guruList,
        kelasList,
        mapelList,
        addGuru,
        updateGuru,
        deleteGuru,
        importGuruList,

        addKelas,
        updateKelas,
        deleteKelas,

        addMapel,
        updateMapel,
        deleteMapel,

        jadwalList,
        addJadwal,
        updateJadwal,
        deleteJadwal,
        updateStatusJadwal,

        checkConflict,
        getAvailablePeriods,

        appSettings,
        updateAppSettings,
        resetToDefaultData,

        activeTab,
        setActiveTab,
        preFillData,
        setPreFillData,

        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
