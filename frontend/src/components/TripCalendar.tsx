import React from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isWithinInterval, parseISO, addDays } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TripCalendarProps {
  startDate?: string;
  days?: number;
  completedDates?: string[];
  onDateClick?: (date: Date) => void;
  variant?: 'compact' | 'full';
}

export default function TripCalendar({ startDate, days = 0, completedDates = [], onDateClick, variant = 'compact' }: TripCalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(startDate ? parseISO(startDate) : new Date());
  
  const tripStart = startDate ? parseISO(startDate) : null;
  const tripEnd = tripStart ? addDays(tripStart, Math.max(0, days - 1)) : null;

  const renderHeader = () => (
    <div className="flex items-center justify-between px-2 py-2 border-b border-slate-200">
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">
        {format(currentMonth, 'MMMM yyyy')}
      </span>
      <div className="flex gap-1">
        <button 
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-1 hover:bg-slate-100 rounded transition-colors"
        >
          <ChevronLeft size={14} />
        </button>
        <button 
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-1 hover:bg-slate-100 rounded transition-colors"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );

  const renderDays = () => {
    const dateFormat = 'EEE';
    const daysArr = [];
    let startDateWeek = startOfWeek(currentMonth);

    for (let i = 0; i < 7; i++) {
      daysArr.push(
        <div key={i} className="text-center text-[8px] font-black uppercase text-slate-400 py-1">
          {format(addDays(startDateWeek, i), dateFormat)}
        </div>
      );
    }
    return <div className="grid grid-cols-7">{daysArr}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const dateStart = startOfWeek(monthStart);
    const dateEnd = endOfWeek(monthEnd);

    const rows = [];
    const daysInInterval = eachDayOfInterval({ start: dateStart, end: dateEnd });

    daysInInterval.forEach((day, i) => {
      const isTripDay = tripStart && tripEnd && isWithinInterval(day, { start: tripStart, end: tripEnd });
      const isCompleted = completedDates.some(d => isSameDay(parseISO(d), day));
      const isCurrentDay = isSameDay(day, new Date());
      const isSelectedMonth = isSameMonth(day, monthStart);

      rows.push(
        <div
          key={day.toString()}
          onClick={() => onDateClick?.(day)}
          className={`
            relative aspect-square flex items-center justify-center text-[10px] font-bold cursor-pointer transition-all
            ${!isSelectedMonth ? 'text-slate-200' : 'text-slate-700'}
            ${isTripDay ? 'bg-primary/20 text-slate-900' : 'hover:bg-slate-50'}
            ${isCompleted ? 'bg-secondary/40' : ''}
            ${i % 7 === 0 ? 'border-l border-slate-100' : ''}
            border-r border-b border-slate-100
          `}
        >
          {isCurrentDay && (
            <div className="absolute top-1 right-1 w-1 h-1 bg-red-400 rounded-full" />
          )}
          {day.getDate()}
          {isTripDay && (
             <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-3 h-[2px] bg-primary rounded-full" />
          )}
        </div>
      );
    });

    return <div className="grid grid-cols-7 border-t border-slate-100">{rows}</div>;
  };

  return (
    <div className={`bg-white border border-slate-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] overflow-hidden ${variant === 'compact' ? 'w-full' : 'max-w-md'}`}>
      {renderHeader()}
      <div className="p-1">
        {renderDays()}
        {renderCells()}
      </div>
    </div>
  );
}
