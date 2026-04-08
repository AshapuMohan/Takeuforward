'use client';

import { useState, useCallback } from 'react';
import { DateRange } from '@/lib/utils';

export function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date()); // Defaults to current date
  const [selectedRange, setSelectedRange] = useState<DateRange>({
    start: null,
    end: null,
  });
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const nextMonth = useCallback(() => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  }, [currentDate]);

  const prevMonth = useCallback(() => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  }, [currentDate]);

  const handleDateClick = useCallback((date: Date) => {
    if (!selectedRange.start || (selectedRange.start && selectedRange.end)) {
      setSelectedRange({ start: date, end: null });
    } else {
      // If end date is before start date, swap them
      if (date < selectedRange.start) {
        setSelectedRange({ start: date, end: selectedRange.start });
      } else {
        setSelectedRange({ start: selectedRange.start, end: date });
      }
    }
  }, [selectedRange]);

  const clearRange = useCallback(() => {
    setSelectedRange({ start: null, end: null });
  }, []);

  return {
    currentDate,
    selectedRange,
    hoverDate,
    nextMonth,
    prevMonth,
    handleDateClick,
    setHoverDate,
    clearRange
  };
}
