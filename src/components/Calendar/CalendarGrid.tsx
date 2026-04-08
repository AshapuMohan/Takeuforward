'use client';

import styles from './Calendar.module.css';
import { 
  getDaysInMonth, 
  getStartDayOfMonth, 
  DAYS_OF_WEEK, 
  isSameDay, 
  isBetween,
  DateRange 
} from '@/lib/utils';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

interface CalendarGridProps {
  currentDate: Date;
  selectedRange: DateRange;
  onDateClick: (date: Date) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onClear: () => void;
}

export default function CalendarGrid({
  currentDate,
  selectedRange,
  onDateClick,
  onPrevMonth,
  onNextMonth,
  onClear
}: CalendarGridProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const daysInMonth = getDaysInMonth(year, month);
  const startDay = getStartDayOfMonth(year, month);
  
  // Previous month days to fill the gap
  const prevMonth = new Date(year, month - 1);
  const daysInPrevMonth = getDaysInMonth(prevMonth.getFullYear(), prevMonth.getMonth());
  const gapDays = Array.from({ length: startDay }, (_, i) => daysInPrevMonth - startDay + i + 1);
  
  // Current month days
  const currentDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  
  // Next month days to fill 42 cells (6 rows)
  const totalCells = gapDays.length + currentDays.length;
  const nextDaysCount = 42 - totalCells;
  const nextDays = Array.from({ length: nextDaysCount }, (_, i) => i + 1);

  const getDayStatus = (day: number, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return { isSelected: false, isInRange: false };
    
    const date = new Date(year, month, day);
    const { start, end } = selectedRange;
    
    const isStart = start && isSameDay(date, start);
    const isEnd = end && isSameDay(date, end);
    const inRange = start && end && isBetween(date, start, end);
    
    return { isStart, isEnd, isInRange: inRange };
  };

  return (
    <div className={styles.gridSection}>
      <div className={styles.controls}>
        <button className={styles.navButton} onClick={onClear} title="Reset Selection">
          <RotateCcw size={16} />
        </button>
        <button className={styles.navButton} onClick={onPrevMonth}>
          <ChevronLeft size={20} />
        </button>
        <button className={styles.navButton} onClick={onNextMonth}>
          <ChevronRight size={20} />
        </button>
      </div>

      <div className={styles.weekDays}>
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className={styles.weekDay}>{day}</div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={month}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className={styles.dateGrid}
        >
          {gapDays.map(day => (
            <div key={`gap-${day}`} className={clsx(styles.dayCell, styles.disabledDay)}>
              {day}
            </div>
          ))}

          {currentDays.map(day => {
            const { isStart, isEnd, isInRange } = getDayStatus(day, true);
            const date = new Date(year, month, day);
            const isWeekend = date.getDay() === 0 || date.getDay() === 6;

            return (
              <div 
                key={`current-${day}`} 
                className={clsx(
                  styles.dayCell,
                  isStart && styles.selectedStart,
                  isEnd && styles.selectedEnd,
                  isInRange && styles.inRange,
                  isWeekend && !isStart && !isEnd && !isInRange && styles.weekendDay
                )}
                onClick={() => onDateClick(date)}
              >
                {day}
              </div>
            );
          })}

          {nextDays.map(day => (
            <div key={`next-${day}`} className={clsx(styles.dayCell, styles.disabledDay)}>
              {day}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
