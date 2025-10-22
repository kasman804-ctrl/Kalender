import type { CalendarEvent, SemesterData } from './types';

export const MONTH_NAMES = [
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  "Januari", "Februari", "Maret", "April", "Mei", "Juni"
];

export const DAY_NAMES = ["M", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
export const DAY_NAMES_FULL = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

// Base data with 2025/2026 as the reference year
// FIX: Corrected the type annotation for BASE_CALENDAR_EVENTS to CalendarEvent[] to fix typing errors.
const BASE_CALENDAR_EVENTS: CalendarEvent[] = [
  // Red events (holidays, important dates)
  { start: "2025-08-17", end: "2025-08-18", description: "Proklamasi & Cuti Bersama", color: "red" },
  { start: "2025-09-05", end: "2025-09-05", description: "Maulid", color: "red" },
  { start: "2025-12-25", end: "2025-12-25", description: "Natal", color: "red" },
  { start: "2026-01-16", end: "2026-01-17", description: "Isra Mi'raj", color: "red" },
  { start: "2026-02-17", end: "2026-02-17", description: "Imlek", color: "red" },
  { start: "2026-02-19", end: "2026-02-21", description: "Perkiraan Libur Awal Ramadhan", color: "red" },
  { start: "2026-03-19", end: "2026-03-21", description: "Nyepi", color: "red" },
  { start: "2026-03-23", end: "2026-03-28", description: "Libur Idul Fitri", color: "red" },
  { start: "2026-04-03", end: "2026-04-04", description: "Wafat Yesus Kristus", color: "red" },
  { start: "2026-05-01", end: "2026-05-02", description: "Hari Buruh", color: "red" },
  { start: "2026-05-14", end: "2026-05-16", description: "Kenaikan Yesus Kristus", color: "red" },
  { start: "2026-05-27", end: "2026-05-28", description: "Hari Raya Idul Adha", color: "red" },
  { start: "2026-06-01", end: "2026-06-01", description: "Hari Lahir Pancasila", color: "red" },

  // Green events
  { start: "2025-07-14", end: "2025-07-16", description: "Awal PBM/MPLS", color: "green" },
  { start: "2025-09-18", end: "2025-09-26", description: "STS 1", color: "green" },
  { start: "2025-12-04", end: "2025-12-12", description: "SAS 1", color: "green" },
  { start: "2025-12-27", end: "2025-12-27", description: "Pembagian Rapor SAS 1", color: "green" },
  { start: "2026-01-05", end: "2026-01-05", description: "Belajar Efektif Semester Genap", color: "green" },
  { start: "2026-02-26", end: "2026-03-06", description: "STS 2", color: "green" },
  { start: "2026-03-09", end: "2026-03-10", description: "Perkiraan Buka Puasa Bersama", color: "green" },
  { start: "2026-04-06", end: "2026-04-11", description: "Ujian Akhir Sekolah", color: "green" },
  { start: "2026-05-04", end: "2026-05-12", description: "Ujian Akhir Sekolah", color: "green" },
  { start: "2026-06-04", end: "2026-06-12", description: "SAS 2", color: "green" },
  { start: "2026-06-20", end: "2026-06-20", description: "Pembagian Raport", color: "green" },

  // Yellow events
  { start: "2025-12-15", end: "2025-12-19", description: "PORSENI", color: "yellow" },
  { start: "2025-12-29", end: "2026-01-02", description: "Libur Semester Ganjil", color: "yellow" },
  { start: "2026-06-22", end: "2026-07-10", description: "Libur Semester Genap", color: "yellow" },
];

export const generateCalendarEvents = (startYear: number): CalendarEvent[] => {
  return BASE_CALENDAR_EVENTS.map(event => {
    // We parse the date string assuming UTC to avoid timezone issues.
    const startDate = new Date(event.start + 'T00:00:00Z');
    const endDate = new Date(event.end + 'T00:00:00Z');

    const newStartYear = startDate.getUTCMonth() >= 6 ? startYear : startYear + 1;
    const newEndYear = endDate.getUTCMonth() >= 6 ? startYear : startYear + 1;

    const newStartDate = new Date(Date.UTC(newStartYear, startDate.getUTCMonth(), startDate.getUTCDate()));
    const newEndDate = new Date(Date.UTC(newEndYear, endDate.getUTCMonth(), endDate.getUTCDate()));

    return {
      ...event,
      start: newStartDate.toISOString().split('T')[0],
      end: newEndDate.toISOString().split('T')[0],
    };
  });
};

export const generateSemesterGanjilData = (startYear: number): SemesterData => ({
  title: "SEMESTER GANJIL",
  events: [
    { date: `14-16 Juli ${startYear}`, description: `Awal PBM TP ${startYear}-${startYear + 1}/MPLS Peserta Didik Baru` },
    { date: `17 Juli ${startYear}`, description: `Efektif Belajar TP ${startYear}-${startYear + 1}` },
    { date: `17 - 18 Agustus ${startYear}`, description: "Proklamasi Kemerdekaan RI dan Cuti Bersama" },
    { date: `05 September ${startYear}`, description: "Maulid" },
    { date: `18 - 26 September ${startYear}`, description: "Sumatif Tengah Semester I (STS 1)" },
    { date: `04 - 12 Desember ${startYear}`, description: "Sumatif Akhir Semester I (SAS 1)" },
    { date: `15 - 19 Desember ${startYear}`, description: "Pekan Olahraga dan Seni (PORSENI)" },
    { date: `25 Desember ${startYear}`, description: "Natal" },
    { date: `27 Desember ${startYear}`, description: "Pembagian Rapor SAS 1" },
    { date: `29 Des ${startYear} - 02 Jan ${startYear + 1}`, description: "Libur Semester Ganjil" },
  ]
});

export const generateSemesterGenapData = (startYear: number): SemesterData => ({
  title: "SEMESTER GENAP",
  events: [
    { date: `5 Januari ${startYear + 1}`, description: "Belajar Efektif Semester Genap" },
    { date: `16 Januari ${startYear + 1}`, description: "Isra Mi'raj" },
    { date: `17 Februari ${startYear + 1}`, description: "Imlek" },
    { date: `19 - 20 Februari ${startYear + 1}`, description: "Perkiraan Libur Awal Ramadhan" },
    { date: `26 Feb - 06 Mar ${startYear + 1}`, description: "Sumatif Tengah Semester II (STS 2)" },
    { date: `09 - 10 Mar ${startYear + 1}`, description: "Perkiraan Buka Puasa Bersama" },
    { date: `19 Maret ${startYear + 1}`, description: "Nyepi" },
    { date: `20 Maret ${startYear + 1}`, description: "Perkiraan Idulfitri" },
    { date: `23 - 27 Maret ${startYear + 1}`, description: "Libur dan Cuti Bersama Idul Fitri 1447 H" },
    { date: `30 Maret ${startYear + 1}`, description: "Masuk Sekolah" },
    { date: `03 April ${startYear + 1}`, description: "Wafat Yesus Kristus" },
    { date: `01 Mei ${startYear + 1}`, description: "Hari Buruh" },
    { date: `04 - 12 Mei ${startYear + 1}`, description: "Ujian Akhir Sekolah Kelas 6 SD" },
    { date: `14 Mei ${startYear + 1}`, description: "Kenaikan Yesus Kristus" },
    { date: `27 Mei ${startYear + 1}`, description: "Perkiraan Hari Raya Idul Adha" },
    { date: `01 Juni ${startYear + 1}`, description: "Hari Lahir Pancasila" },
    { date: `04 - 12 Juni ${startYear + 1}`, description: "Sumatif Akhir Semester II (SAS 2)" },
    { date: `20 Juni ${startYear + 1}`, description: "Pembagian Raport kenaikan Kelas" },
    { date: `22 Juni - 10 Juli ${startYear + 1}`, description: "Libur Semester Genap" },
  ]
});