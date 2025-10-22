import React, { useMemo } from 'react';
import { MONTH_NAMES, DAY_NAMES } from '../constants';
import type { CustomDateStyle, CalendarEvent } from '../types';

interface MonthViewProps {
  monthDate: Date;
  onDateClick: (date: Date) => void;
  customStyles: Record<string, CustomDateStyle>;
  calendarEvents: CalendarEvent[];
  dateToMasterKeyMap: Record<string, string>;
}

const getEventColorForDate = (date: Date, calendarEvents: CalendarEvent[]): string => {
  const dateStr = date.toISOString().split('T')[0];
  for (const event of calendarEvents) {
    if (dateStr >= event.start && dateStr <= event.end) {
      if (event.color === 'red') return 'bg-red-500 text-white';
      if (event.color === 'green') return 'bg-green-400 text-black';
      if (event.color === 'yellow') return 'bg-yellow-400 text-black';
    }
  }
  return '';
};


const MonthView: React.FC<MonthViewProps> = ({ monthDate, onDateClick, customStyles, calendarEvents, dateToMasterKeyMap }) => {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  
  // Adjust month index for display name array (July is 0)
  const monthNameIndex = month >= 6 ? month - 6 : month + 6;
  const monthName = MONTH_NAMES[monthNameIndex];


  const calendarDays = useMemo(() => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const totalCells = 42; // Always render 6 rows (6 * 7 = 42)

    const daysArray: (number | null)[] = [];

    // Add blank cells for the beginning of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      daysArray.push(null);
    }

    // Add the days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      daysArray.push(i);
    }
    
    // Add blank cells for the end of the month to fill the grid
    while (daysArray.length < totalCells) {
      daysArray.push(null);
    }
    
    return daysArray;
  }, [year, month]);

  const headerColor = month < 6 || (month === 11 && year === 2025) ? 'bg-blue-600' : 'bg-green-600';
  const academicYearStart = month >= 6 ? year : year - 1;
  const isGanjil = month >= 6 && year === academicYearStart;
  const finalHeaderColor = isGanjil ? 'bg-green-600' : 'bg-blue-600'


  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-black">
      <div className={`p-2 text-center font-bold text-white ${finalHeaderColor}`}>
        {monthName} {year}
      </div>
      <div className="grid grid-cols-7 text-center border-t-2 border-b-2 border-black font-semibold">
        {DAY_NAMES.map((day, index) => (
          <div key={day} className={`p-1 border-l border-black ${index === 0 ? 'border-l-0' : ''} ${index === 5 ? 'text-green-600' : 'text-black'}`}>
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {calendarDays.map((day, index) => {
          if (!day) {
            return (
              <div
                key={`blank-${index}`}
                className="border-t border-l border-black h-10"
              />
            );
          }
          
          const currentDate = new Date(Date.UTC(year, month, day));
          const dayOfWeek = currentDate.getUTCDay();
          const dateKey = currentDate.toISOString().split('T')[0];
          
          const eventStyle = getEventColorForDate(currentDate, calendarEvents);
          const masterKey = dateToMasterKeyMap[dateKey];
          const customStyle = masterKey ? customStyles[masterKey] : undefined;


          let dayClasses = `flex items-center justify-center p-1 border-t border-l border-black cursor-pointer hover:bg-blue-100 transition-colors text-sm h-10`;

          let style: React.CSSProperties = {};

          if (customStyle) {
            style.backgroundColor = customStyle.backgroundColor;
            style.color = customStyle.textColor;
          } else if (eventStyle) {
            dayClasses += ` ${eventStyle}`;
          }

          if (!customStyle && !eventStyle) {
             if (dayOfWeek === 0 || dayOfWeek === 6) { // Sunday or Saturday
                 dayClasses += ' text-red-600';
             } else {
                 dayClasses += ' text-black';
             }
          }

          return (
            <div
              key={day}
              className={dayClasses}
              style={style}
              onClick={() => onDateClick(currentDate)}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MonthView;