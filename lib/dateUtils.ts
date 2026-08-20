import { Hari } from '@/types/schedule';

export function getHariFromDate(dateStr: string): Hari {
  // dateStr format: YYYY-MM-DD
  const date = new Date(dateStr + 'T00:00:00');
  const dayIndex = date.getDay(); // 0 is Sunday, 1 is Monday ... 6 is Saturday
  
  switch (dayIndex) {
    case 1:
      return 'Senin';
    case 2:
      return 'Selasa';
    case 3:
      return 'Rabu';
    case 4:
      return 'Kamis';
    case 5:
      return 'Jumat';
    case 6:
      return 'Sabtu';
    default:
      return 'Senin'; // fallback
  }
}

export function formatTanggalIndo(dateStr: string, includeHari: boolean = true): string {
  try {
    const date = new Date(dateStr + 'T00:00:00');
    if (isNaN(date.getTime())) return dateStr;
    
    const bulanIndo = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    const hari = getHariFromDate(dateStr);
    const day = date.getDate();
    const month = bulanIndo[date.getMonth()];
    const year = date.getFullYear();
    
    if (includeHari) {
      return `${hari}, ${day} ${month} ${year}`;
    }
    return `${day} ${month} ${year}`;
  } catch {
    return dateStr;
  }
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDatesOfWeek(referenceDate: string = getTodayDateString()): { hari: Hari; tanggal: string }[] {
  const ref = new Date(referenceDate + 'T00:00:00');
  const dayOfWeek = ref.getDay(); // 0 (Sun) - 6 (Sat)
  
  // Calculate distance from Monday (day 1)
  // If Sunday (0), we can treat it as start of next week or previous week. Let's make Monday day 1
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  
  const monday = new Date(ref);
  monday.setDate(ref.getDate() + diffToMonday);
  
  const days: { hari: Hari; tanggal: string }[] = [];
  const namaHari: Hari[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  
  for (let i = 0; i < 6; i++) {
    const current = new Date(monday);
    current.setDate(monday.getDate() + i);
    
    const year = current.getFullYear();
    const month = String(current.getMonth() + 1).padStart(2, '0');
    const day = String(current.getDate()).padStart(2, '0');
    
    days.push({
      hari: namaHari[i],
      tanggal: `${year}-${month}-${day}`,
    });
  }
  
  return days;
}
