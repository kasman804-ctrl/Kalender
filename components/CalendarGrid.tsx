
import React from 'react';
import MonthView from './MonthView';
import type { CustomDateStyle, CalendarEvent } from '../types';

interface CalendarGridProps {
  onDateClick: (date: Date) => void;
  customStyles: Record<string, CustomDateStyle>;
  academicYearStart: number;
  calendarEvents: CalendarEvent[];
  dateToMasterKeyMap: Record<string, string>;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({ onDateClick, customStyles, academicYearStart, calendarEvents, dateToMasterKeyMap }) => {
  const months = Array.from({ length: 12 }, (_, i) => {
    const monthIndex = (i + 6) % 12; // Start from July (index 6)
    const year = academicYearStart + Math.floor((i + 6) / 12);
    return new Date(year, monthIndex, 1);
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {months.map(monthDate => (
        <MonthView
          key={monthDate.toString()}
          monthDate={monthDate}
          onDateClick={onDateClick}
          customStyles={customStyles}
          calendarEvents={calendarEvents}
          dateToMasterKeyMap={dateToMasterKeyMap}
        />
      ))}
    </div>
  );
};

export default CalendarGrid;
