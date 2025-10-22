
import React, { useState, useCallback, useMemo } from 'react';
import CalendarGrid from './components/CalendarGrid';
import EventTables from './components/EventTables';
import SettingsPanel from './components/SettingsPanel';
import Header from './components/Header';
import EventDetailsModal from './components/EventDetailsModal';
import type { CustomDateStyle } from './types';
import { generateCalendarEvents, generateSemesterGanjilData, generateSemesterGenapData, MONTH_NAMES } from './constants';

const INDONESIAN_MONTH_MAP: { [key: string]: number } = {
    'januari': 0, 'jan': 0,
    'februari': 1, 'feb': 1,
    'maret': 2, 'mar': 2,
    'april': 3, 'apr': 3,
    'mei': 4,
    'juni': 5, 'jun': 5,
    'juli': 6, 'jul': 6,
    'agustus': 7, 'agu': 7,
    'september': 8, 'sep': 8,
    'oktober': 9, 'okt': 9,
    'november': 10, 'nov': 10,
    'desember': 11, 'des': 11
};

const parseDateStringToDate = (dateStr: string): Date | null => {
    const words = dateStr.toLowerCase().replace('-', ' ').split(' ').filter(p => p);
    if (words.length < 2) return null;

    const day = parseInt(words[0], 10);
    if (isNaN(day)) return null;

    let month = -1;
    let year = -1;

    for(let i = 1; i < words.length; i++) {
        if (words[i] in INDONESIAN_MONTH_MAP) {
            month = INDONESIAN_MONTH_MAP[words[i]];
            if (words.length > i + 1) {
                const potentialYear = parseInt(words[i+1], 10);
                if (!isNaN(potentialYear) && potentialYear > 1900) {
                    year = potentialYear;
                    break;
                }
            }
        }
    }
    
    if (year === -1) {
        const potentialYear = parseInt(words[words.length - 1], 10);
        if (!isNaN(potentialYear) && potentialYear > 1900) {
            year = potentialYear;
        }
    }
    
    if (month === -1 || year === -1) {
        console.warn('Could not parse date:', dateStr);
        return new Date(0);
    }

    return new Date(year, month, day);
};


const App: React.FC = () => {
  const [customStyles, setCustomStyles] = useState<Record<string, CustomDateStyle>>({});
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const academicYearStart = useMemo(() => {
    const now = new Date();
    // Academic year starts in July (month index 6)
    return now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
  }, []);

  const academicYearEnd = useMemo(() => academicYearStart + 1, [academicYearStart]);

  const dynamicCalendarEvents = useMemo(() => generateCalendarEvents(academicYearStart), [academicYearStart]);
  const baseSemesterGanjilData = useMemo(() => generateSemesterGanjilData(academicYearStart), [academicYearStart]);
  const baseSemesterGenapData = useMemo(() => generateSemesterGenapData(academicYearStart), [academicYearStart]);

  const dateToMasterKeyMap = useMemo(() => {
    const map: Record<string, string> = {};
    const academicEndDate = new Date(academicYearEnd, 6, 30); // End of June

    // FIX: Replaced `Object.entries` with `Object.keys` to fix TypeScript error where `style` was inferred as `unknown`.
    // This ensures `style` is correctly typed as `CustomDateStyle`.
    Object.keys(customStyles).forEach((masterKey) => {
      const style = customStyles[masterKey];
      map[masterKey] = masterKey; // The event itself
      
      if (style.recurrence && style.recurrence.type !== 'none') {
        let currentDate = new Date(masterKey + 'T00:00:00Z');
        const recurrenceEndDate = style.recurrence.until ? new Date(style.recurrence.until + 'T00:00:00Z') : academicEndDate;

        while (true) {
          if (style.recurrence.type === 'weekly') {
            currentDate.setUTCDate(currentDate.getUTCDate() + 7);
          } else if (style.recurrence.type === 'monthly') {
            currentDate.setUTCMonth(currentDate.getUTCMonth() + 1);
          }

          if (currentDate > recurrenceEndDate) break;

          const currentDateKey = currentDate.toISOString().split('T')[0];
          map[currentDateKey] = masterKey;
        }
      }
    });
    return map;
  }, [customStyles, academicYearEnd]);

  const { ganjilData, genapData } = useMemo(() => {
    const newGanjilData = JSON.parse(JSON.stringify(baseSemesterGanjilData));
    const newGenapData = JSON.parse(JSON.stringify(baseSemesterGenapData));

    Object.entries(dateToMasterKeyMap).forEach(([dateKey, masterKey]) => {
      const style = customStyles[masterKey];
      if (style && style.agenda && style.agenda.trim() !== '') {
        const date = new Date(dateKey + 'T00:00:00Z');
        const month = date.getUTCMonth();
        const day = date.getUTCDate();
        const year = date.getUTCFullYear();
        
        const isGanjilSemester = (year === academicYearStart && month >= 6) || (year === academicYearStart && month <= 11);

        const monthNameIndex = month >= 6 ? month - 6 : month + 6;
        const monthName = MONTH_NAMES[monthNameIndex];

        const newEvent = {
            date: `${day} ${monthName} ${year}`,
            description: style.agenda,
        };

        if(isGanjilSemester) {
            newGanjilData.events.push(newEvent);
        } else {
            newGenapData.events.push(newEvent);
        }
      }
    });
    
    const sortEvents = (a: {date: string}, b: {date: string}) => {
        const dateA = parseDateStringToDate(a.date);
        const dateB = parseDateStringToDate(b.date);
        if (!dateA || !dateB) return 0;
        return dateA.getTime() - dateB.getTime();
    };

    newGanjilData.events.sort(sortEvents);
    newGenapData.events.sort(sortEvents);

    return { ganjilData: newGanjilData, genapData: newGenapData };

  }, [baseSemesterGanjilData, baseSemesterGenapData, customStyles, dateToMasterKeyMap, academicYearStart]);
  
  const eventsOnSelectedDate = useMemo(() => {
    if (!selectedDate) return [];
    
    const events: string[] = [];
    const dateStr = selectedDate.toISOString().split('T')[0];

    // Find predefined events
    for (const event of dynamicCalendarEvents) {
        if (dateStr >= event.start && dateStr <= event.end) {
            events.push(event.description);
        }
    }

    // Find custom event
    const masterKey = dateToMasterKeyMap[dateStr];
    const customStyle = masterKey ? customStyles[masterKey] : undefined;
    if (customStyle && customStyle.agenda && customStyle.agenda.trim() !== '') {
        // Avoid duplicates
        if (!events.includes(customStyle.agenda.trim())) {
             events.push(customStyle.agenda.trim());
        }
    }
    
    return events;
  }, [selectedDate, dynamicCalendarEvents, customStyles, dateToMasterKeyMap]);


  const handleDateClick = useCallback((date: Date) => {
    setSelectedDate(date);
    setIsDetailsModalOpen(true);
  }, []);

  const handleSaveStyle = useCallback((date: Date, style: CustomDateStyle) => {
    const dateKey = date.toISOString().split('T')[0];
    setCustomStyles(prev => ({ ...prev, [dateKey]: style }));
    setIsSettingsOpen(false);
  }, []);

  const handleDeleteStyle = useCallback((date: Date) => {
    const dateKey = date.toISOString().split('T')[0];
    setCustomStyles(prev => {
      const newStyles = { ...prev };
      delete newStyles[dateKey];
      return newStyles;
    });
    setIsSettingsOpen(false);
  }, []);
  
  const selectedDateKey = selectedDate?.toISOString().split('T')[0];
  const masterKeyForSelectedDate = selectedDateKey ? dateToMasterKeyMap[selectedDateKey] : undefined;
  const canonicalDateForPanel = masterKeyForSelectedDate ? new Date(masterKeyForSelectedDate + 'T00:00:00Z') : selectedDate;
  const currentStyleForPanel = canonicalDateForPanel ? customStyles[canonicalDateForPanel.toISOString().split('T')[0]] : undefined;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header onSettingsClick={() => {
          setSelectedDate(null);
          setIsSettingsOpen(true);
        }} academicYearStart={academicYearStart} />
        
        <main className="mt-6">
          <CalendarGrid
            onDateClick={handleDateClick}
            customStyles={customStyles}
            academicYearStart={academicYearStart}
            calendarEvents={dynamicCalendarEvents}
            dateToMasterKeyMap={dateToMasterKeyMap}
          />
          <EventTables 
            ganjilData={ganjilData}
            genapData={genapData}
          />
        </main>
      </div>

      {isDetailsModalOpen && selectedDate && (
        <EventDetailsModal
          date={selectedDate}
          events={eventsOnSelectedDate}
          onClose={() => setIsDetailsModalOpen(false)}
        />
      )}

      {isSettingsOpen && (
        <SettingsPanel
          selectedDate={canonicalDateForPanel}
          onClose={() => setIsSettingsOpen(false)}
          onSave={handleSaveStyle}
          onDelete={handleDeleteStyle}
          currentStyle={currentStyleForPanel}
          onDateChange={setSelectedDate}
        />
      )}
    </div>
  );
};

export default App;
