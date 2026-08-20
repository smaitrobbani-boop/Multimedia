import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { JadwalMultimedia, AppSettings } from '@/types/schedule';
import { formatTanggalIndo } from '@/lib/dateUtils';

interface GenerateMonthlyReportPDFParams {
  monthlyData: JadwalMultimedia[];
  selectedMonthName: string;
  selectedYear: string;
  appSettings: AppSettings;
  filterInfo?: {
    guruName?: string;
    mapelName?: string;
    kelasName?: string;
  };
  summaryStats?: {
    totalPenggunaan: number;
    topGuru: [string, number];
    topMapel: [string, number];
    topKelas: [string, number];
  };
}

export function generateMonthlyReportPDF({
  monthlyData,
  selectedMonthName,
  selectedYear,
  appSettings,
  filterInfo,
  summaryStats,
}: GenerateMonthlyReportPDFParams): jsPDF {
  // Create A4 portrait document (210 x 297 mm)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 14;
  let currentY = 15;

  // --- KOP SURAT SEKOLAH ---
  // Logo / Emblem Box
  doc.setFillColor(6, 95, 70); // Emerald 800
  doc.roundedRect(marginX, currentY, 16, 16, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('IT', marginX + 8, currentY + 10.5, { align: 'center' });

  // School Header Text
  doc.setTextColor(15, 23, 42); // Slate 900
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(appSettings.namaSekolah.toUpperCase() || 'SMA - SMP IT ALBASHIROH TUREN', marginX + 20, currentY + 5);

  doc.setFontSize(9.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(51, 65, 85); // Slate 700
  doc.text(appSettings.subNamaSekolah || 'Sistem Informasi Pengelolaan & Reservasi Laboratorium Multimedia', marginX + 20, currentY + 10);

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139); // Slate 500
  const contactText = `${appSettings.alamatSekolah} | Telp: ${appSettings.teleponSekolah}`;
  doc.text(contactText, marginX + 20, currentY + 14.5);

  currentY += 20;

  // Double Divider Line
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.8);
  doc.line(marginX, currentY, pageWidth - marginX, currentY);
  doc.setLineWidth(0.3);
  doc.line(marginX, currentY + 1.2, pageWidth - marginX, currentY + 1.2);

  currentY += 6;

  // --- JUDUL DOKUMEN & PERIODE ---
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(6, 95, 70);
  doc.text('LAPORAN REKAPITULASI PENGGUNAAN RUANGAN MULTIMEDIA', pageWidth / 2, currentY, { align: 'center' });

  currentY += 4.5;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`Periode: Bulan ${selectedMonthName} ${selectedYear}`, pageWidth / 2, currentY, { align: 'center' });

  currentY += 5;

  // Optional Filter Tags Line
  const filterTags: string[] = [];
  if (filterInfo?.guruName) filterTags.push(`Guru: ${filterInfo.guruName}`);
  if (filterInfo?.mapelName) filterTags.push(`Mapel: ${filterInfo.mapelName}`);
  if (filterInfo?.kelasName) filterTags.push(`Kelas: ${filterInfo.kelasName}`);

  if (filterTags.length > 0) {
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(`Filter Diterapkan: [ ${filterTags.join(' | ')} ]`, marginX, currentY);
    currentY += 4;
  }

  // --- SUMMARY STATS HIGHLIGHT BOX ---
  if (summaryStats && monthlyData.length > 0) {
    const boxWidth = pageWidth - marginX * 2;
    const boxHeight = 12;
    doc.setFillColor(241, 245, 249); // Slate 100
    doc.setDrawColor(203, 213, 225); // Slate 300
    doc.roundedRect(marginX, currentY, boxWidth, boxHeight, 1.5, 1.5, 'FD');

    const colW = boxWidth / 4;
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(100, 116, 139);

    doc.text('TOTAL PENGGUNAAN', marginX + 4, currentY + 4);
    doc.text('GURU TERAKTIF', marginX + colW + 4, currentY + 4);
    doc.text('MAPEL TERBANYAK', marginX + colW * 2 + 4, currentY + 4);
    doc.text('KELAS TERBANYAK', marginX + colW * 3 + 4, currentY + 4);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);

    doc.text(`${summaryStats.totalPenggunaan} Jam Sesi`, marginX + 4, currentY + 9);
    doc.text(`${summaryStats.topGuru[0]} (${summaryStats.topGuru[1]}x)`, marginX + colW + 4, currentY + 9, {
      maxWidth: colW - 6,
    });
    doc.text(`${summaryStats.topMapel[0]} (${summaryStats.topMapel[1]}x)`, marginX + colW * 2 + 4, currentY + 9, {
      maxWidth: colW - 6,
    });
    doc.text(`${summaryStats.topKelas[0]} (${summaryStats.topKelas[1]}x)`, marginX + colW * 3 + 4, currentY + 9, {
      maxWidth: colW - 6,
    });

    currentY += boxHeight + 4;
  }

  // --- DATA TABLE ---
  const tableHeaders = [
    ['No', 'Tanggal', 'Hari', 'Jam', 'Guru Pengajar', 'Mata Pelajaran', 'Kelas', 'Keterangan', 'Status'],
  ];

  const tableRows =
    monthlyData.length > 0
      ? monthlyData.map((item, idx) => [
          String(idx + 1),
          formatTanggalIndo(item.tanggal, false),
          item.hari,
          item.jam_ke.replace('Jam ke-', 'J-'),
          item.nama_guru,
          item.nama_mapel,
          item.nama_kelas,
          item.keterangan || '-',
          item.status,
        ])
      : [['-', '-', '-', '-', 'Tidak ada jadwal terdaftar pada periode ini', '-', '-', '-', '-']];

  autoTable(doc, {
    startY: currentY,
    head: tableHeaders,
    body: tableRows,
    theme: 'grid',
    margin: { left: marginX, right: marginX, bottom: 25 },
    styles: {
      fontSize: 7.5,
      cellPadding: 2,
      font: 'helvetica',
      textColor: [15, 23, 42],
      lineColor: [203, 213, 225],
      lineWidth: 0.1,
    },
    headStyles: {
      fillColor: [6, 95, 70], // Emerald 800
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      halign: 'center',
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 8 },
      1: { cellWidth: 22, halign: 'center' },
      2: { cellWidth: 14, halign: 'center' },
      3: { cellWidth: 12, halign: 'center', fontStyle: 'bold' },
      4: { cellWidth: 32 },
      5: { cellWidth: 30 },
      6: { cellWidth: 16, halign: 'center', fontStyle: 'bold' },
      7: { cellWidth: 30 },
      8: { cellWidth: 18, halign: 'center' },
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
  });

  // Calculate final Y after table
  // @ts-expect-error autoTable adds lastAutoTable to doc
  const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY : currentY + 40;

  // Ensure signatures fit on the current page, otherwise add new page
  let signatureY = finalY + 8;
  if (signatureY + 40 > doc.internal.pageSize.getHeight() - 15) {
    doc.addPage();
    signatureY = 20;
  }

  // --- OFFICIAL SIGNATURES ---
  const todayStr = formatTanggalIndo(new Date().toISOString().substring(0, 10), false);
  const sigColWidth = (pageWidth - marginX * 2) / 2;

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(30, 41, 59);

  // Left Signature: Kepala Sekolah
  doc.text('Mengetahui,', marginX + 10, signatureY);
  doc.setFont('helvetica', 'bold');
  doc.text('Kepala Sekolah', marginX + 10, signatureY + 4.5);

  doc.setFont('helvetica', 'bold');
  doc.text(appSettings.namaKepalaSekolah, marginX + 10, signatureY + 26);
  doc.setLineWidth(0.3);
  doc.line(marginX + 10, signatureY + 27, marginX + 10 + 55, signatureY + 27);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(`NIP. ${appSettings.nipKepalaSekolah}`, marginX + 10, signatureY + 30.5);

  // Right Signature: Penanggung Jawab Lab Multimedia
  doc.setFontSize(8.5);
  doc.text(`Turen, ${todayStr}`, pageWidth - marginX - sigColWidth + 10, signatureY);
  doc.setFont('helvetica', 'bold');
  doc.text('Penanggung Jawab Lab Multimedia', pageWidth - marginX - sigColWidth + 10, signatureY + 4.5);

  doc.setFont('helvetica', 'bold');
  doc.text(appSettings.namaPenanggungJawabLab, pageWidth - marginX - sigColWidth + 10, signatureY + 26);
  doc.line(
    pageWidth - marginX - sigColWidth + 10,
    signatureY + 27,
    pageWidth - marginX - sigColWidth + 10 + 60,
    signatureY + 27
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(`NIP. ${appSettings.nipPenanggungJawabLab}`, pageWidth - marginX - sigColWidth + 10, signatureY + 30.5);

  // --- FOOTER & PAGE NUMBERING ---
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184); // Slate 400
    doc.text(
      `Dokumen Resmi Sistem Penjadwalan Lab Multimedia SMA - SMP IT Albashiroh Turen`,
      marginX,
      doc.internal.pageSize.getHeight() - 8
    );
    doc.text(
      `Halaman ${i} dari ${totalPages}`,
      pageWidth - marginX,
      doc.internal.pageSize.getHeight() - 8,
      { align: 'right' }
    );
  }

  return doc;
}

export function downloadMonthlyReportPDF(params: GenerateMonthlyReportPDFParams) {
  const doc = generateMonthlyReportPDF(params);
  const filename = `Laporan_Multimedia_${params.selectedMonthName}_${params.selectedYear}.pdf`;
  doc.save(filename);
  return filename;
}

export function openMonthlyReportPDFInNewTab(params: GenerateMonthlyReportPDFParams) {
  const doc = generateMonthlyReportPDF(params);
  const blobUrl = doc.output('bloburl');
  window.open(blobUrl, '_blank');
}
