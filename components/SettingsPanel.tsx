import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { CustomDateStyle } from '../types';
import { DAY_NAMES_FULL } from '../constants';

interface SettingsPanelProps {
  selectedDate: Date | null;
  currentStyle?: CustomDateStyle;
  onClose: () => void;
  onSave: (date: Date, style: CustomDateStyle) => void;
  onDelete: (date: Date) => void;
  onDateChange: (date: Date | null) => void;
}

const colorPresets = [
  { name: 'Pink', bg: '#FECDD3', text: '#9F1239' }, // tailwind rose-200, rose-800
  { name: 'Yellow', bg: '#FEF08A', text: '#854D0E' }, // tailwind yellow-200, yellow-800
  { name: 'Green', bg: '#BBF7D0', text: '#166534' }, // tailwind green-200, green-800
  { name: 'Orange', bg: '#FED7AA', text: '#9A3412' }, // tailwind orange-200, orange-800
];

const DAY_NAMES_COMPACT = ["M", "S", "S", "R", "K", "J", "S"];

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  selectedDate,
  currentStyle,
  onClose,
  onSave,
  onDelete,
  onDateChange,
}) => {
  const [agenda, setAgenda] = useState('');
  const [backgroundColor, setBackgroundColor] = useState(colorPresets[0].bg);
  const [textColor, setTextColor] = useState(colorPresets[0].text);
  const [recurrenceType, setRecurrenceType] = useState<'none' | 'weekly' | 'monthly'>('none');
  const [recurrenceUntil, setRecurrenceUntil] = useState('');
  
  const [pickerDate, setPickerDate] = useState(selectedDate || new Date());

  useEffect(() => {
    if (selectedDate) {
       // Sync picker to show the month of the selected date
       setPickerDate(new Date(Date.UTC(selectedDate.getUTCFullYear(), selectedDate.getUTCMonth(), 1)));
    }
  }, [selectedDate]);

  useEffect(() => {
    if (selectedDate && currentStyle) {
      setAgenda(currentStyle.agenda || '');
      
      const matchingPreset = colorPresets.find(p => p.bg === currentStyle.backgroundColor);
      if (matchingPreset) {
        setBackgroundColor(matchingPreset.bg);
        setTextColor(matchingPreset.text);
      } else {
        // If color is not in preset (e.g. from old data), default to first preset
        setBackgroundColor(colorPresets[0].bg);
        setTextColor(colorPresets[0].text);
      }

      setRecurrenceType(currentStyle.recurrence?.type || 'none');
      setRecurrenceUntil(currentStyle.recurrence?.until || '');
    } else {
      setAgenda('');
      setBackgroundColor(colorPresets[0].bg);
      setTextColor(colorPresets[0].text);
      setRecurrenceType('none');
      setRecurrenceUntil('');
    }
  }, [selectedDate, currentStyle]);
  
  const handleSave = useCallback(() => {
    if (selectedDate) {
      const style: CustomDateStyle = {
        agenda,
        backgroundColor,
        textColor,
      };
      if (recurrenceType !== 'none') {
        style.recurrence = {
          type: recurrenceType,
          until: recurrenceUntil || undefined,
        };
      }
      onSave(selectedDate, style);
    }
  }, [selectedDate, onSave, agenda, backgroundColor, textColor, recurrenceType, recurrenceUntil]);

  const handleDelete = useCallback(() => {
    if (selectedDate) {
      const isRecurring = currentStyle?.recurrence && currentStyle.recurrence.type !== 'none';
      if (isRecurring) {
        if (window.confirm('Ini adalah acara berulang. Menghapusnya akan menghapus semua acara di masa mendatang. Apakah Anda yakin?')) {
          onDelete(selectedDate);
        }
      } else {
        onDelete(selectedDate);
      }
    }
  }, [selectedDate, onDelete, currentStyle]);

  const calendarDays = useMemo(() => {
    const year = pickerDate.getUTCFullYear();
    const month = pickerDate.getUTCMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // Note: getUTCDay() is 0 for Sunday. We adjust to make Monday the start of the week (0).
    const firstDayOfMonth = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7; 
    const daysArray: (number | null)[] = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      daysArray.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      daysArray.push(i);
    }
    while (daysArray.length % 7 !== 0) {
      daysArray.push(null);
    }
    return daysArray;
  }, [pickerDate]);

  const handlePrevMonth = () => setPickerDate(new Date(Date.UTC(pickerDate.getUTCFullYear(), pickerDate.getUTCMonth() - 1, 1)));
  const handleNextMonth = () => setPickerDate(new Date(Date.UTC(pickerDate.getUTCFullYear(), pickerDate.getUTCMonth() + 1, 1)));

  const formattedDate = selectedDate
    ? `${DAY_NAMES_FULL[selectedDate.getUTCDay()]}, ${selectedDate.getUTCDate()} ${selectedDate.toLocaleString('default', { month: 'long', timeZone: 'UTC' })} ${selectedDate.getUTCFullYear()}`
    : 'Pilih tanggal dari kalender';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-gray-800">Pengaturan Agenda</h3>
          <p className="text-sm text-gray-500">Tambah atau ubah agenda kustom untuk tanggal yang dipilih.</p>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-gray-700">Tanggal</label>
            <div className="mt-1 bg-white border border-gray-300 rounded-md shadow-sm p-2">
              <div className="flex justify-between items-center mb-2 px-2">
                <button onClick={handlePrevMonth} className="p-1 rounded-full hover:bg-gray-100" aria-label="Bulan sebelumnya">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <span className="font-semibold text-sm">{pickerDate.toLocaleString('id-ID', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</span>
                <button onClick={handleNextMonth} className="p-1 rounded-full hover:bg-gray-100" aria-label="Bulan berikutnya">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
              <div className="grid grid-cols-7 text-center text-xs text-gray-500 font-medium">
                {DAY_NAMES_COMPACT.map((d, i) => <div key={i}>{d}</div>)}
              </div>
              <div className="grid grid-cols-7 mt-1">
                {calendarDays.map((day, index) => {
                  if (!day) return <div key={`blank-${index}`} className="h-8 w-8"></div>;

                  const dayDate = new Date(Date.UTC(pickerDate.getUTCFullYear(), pickerDate.getUTCMonth(), day));
                  const isSelected = selectedDate && dayDate.getTime() === selectedDate.getTime();
                  const isToday = new Date().toDateString() === new Date(dayDate.getTime() + dayDate.getTimezoneOffset() * 60000).toDateString();
                  
                  return (
                    <div key={day} className="flex justify-center items-center">
                       <button
                          onClick={() => onDateChange(dayDate)}
                          className={`h-8 w-8 rounded-full text-sm flex items-center justify-center
                            ${isSelected ? 'bg-blue-600 text-white' : ''}
                            ${!isSelected && isToday ? 'bg-blue-100 text-blue-700' : ''}
                            ${!isSelected && !isToday ? 'hover:bg-gray-100' : ''}`}
                        >
                          {day}
                        </button>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">{selectedDate ? formattedDate : 'Pilih tanggal untuk menambah/mengubah agenda.'}</p>
          </div>

          {selectedDate && (
            <>
              <div className="border-t pt-4">
                <h4 className="text-md font-semibold text-gray-800 mb-2">Agenda Kustom</h4>
                <div>
                  <label htmlFor="agenda" className="block text-sm font-medium text-gray-700">Agenda</label>
                  <input
                    type="text"
                    id="agenda"
                    value={agenda}
                    onChange={(e) => setAgenda(e.target.value)}
                    placeholder="e.g., Rapat Guru"
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700">Warna</label>
                  <div className="flex space-x-3 mt-2">
                    {colorPresets.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => {
                          setBackgroundColor(preset.bg);
                          setTextColor(preset.text);
                        }}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${backgroundColor === preset.bg ? 'border-blue-500 ring-2 ring-blue-500 ring-offset-1' : 'border-gray-300 hover:border-gray-400'}`}
                        style={{ backgroundColor: preset.bg }}
                        aria-label={`Pilih warna ${preset.name}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="text-md font-semibold text-gray-800 mb-2">Pengulangan</h4>
                <div>
                  <label htmlFor="recurrence" className="block text-sm font-medium text-gray-700">Ulangi</label>
                  <select
                    id="recurrence"
                    value={recurrenceType}
                    onChange={(e) => setRecurrenceType(e.target.value as 'none' | 'weekly' | 'monthly')}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  >
                    <option value="none">Tidak Berulang</option>
                    <option value="weekly">Mingguan</option>
                    <option value="monthly">Bulanan</option>
                  </select>
                </div>
                {recurrenceType !== 'none' && (
                  <div className="mt-4">
                    <label htmlFor="recurrence-until" className="block text-sm font-medium text-gray-700">Ulangi Hingga (Opsional)</label>
                    <input
                      type="date"
                      id="recurrence-until"
                      value={recurrenceUntil}
                      onChange={(e) => setRecurrenceUntil(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <div className="p-4 bg-gray-50 flex justify-between rounded-b-lg">
          <div>
            {selectedDate && currentStyle && (
              <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">
                Hapus
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition">
              Tutup
            </button>
            <button onClick={handleSave} disabled={!selectedDate} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:bg-gray-400">
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;