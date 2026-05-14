'use client';

import { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DatePickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
}

export function DatePicker({ value, onChange }: DatePickerProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const handlePrevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  const handleNextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));

  const isPastDate = (day: number) => {
    const dateToCheck = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return dateToCheck < today;
  };

  const isSelected = (day: number) => {
    if (!value) return false;
    return value.getDate() === day && 
           value.getMonth() === currentMonth.getMonth() && 
           value.getFullYear() === currentMonth.getFullYear();
  };

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const padding = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  return (
    <div className="bg-white border border-emerald-900/10 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4 text-emerald-900">
        <button type="button" onClick={handlePrevMonth} className="p-1 hover:bg-emerald-50 rounded-full">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-semibold">
          {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </span>
        <button type="button" onClick={handleNextMonth} className="p-1 hover:bg-emerald-50 rounded-full">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
          <div key={day} className="text-emerald-900/50 font-medium">{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {padding.map((i) => (
          <div key={`pad-${i}`} className="w-8 h-8" />
        ))}
        {days.map((day) => {
          const past = isPastDate(day);
          const selected = isSelected(day);
          
          return (
            <button
              key={day}
              type="button"
              disabled={past}
              onClick={() => onChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors",
                past ? "text-gray-300 cursor-not-allowed" : "hover:bg-emerald-100 text-emerald-900",
                selected ? "bg-emerald-900 text-white hover:bg-emerald-800 shadow-md" : ""
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
