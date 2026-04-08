'use client';

import React from 'react';
import styles from './Calendar.module.css';
import CalendarGrid from './CalendarGrid';
import NotesSection from './NotesSection';
import { useCalendar } from '@/hooks/useCalendar';
import { formatMonthName } from '@/lib/utils';
import Image from 'next/image';

export default function Calendar() {
  const {
    currentDate,
    selectedRange,
    nextMonth,
    prevMonth,
    handleDateClick,
    clearRange
  } = useCalendar();

  return (
    <div className={styles.calendarWrapper}>
      {/* Spiral Binder */}
      <div className={styles.binder}>
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className={styles.spiral} />
        ))}
      </div>

      {/* Hero Section */}
      <div className={styles.heroSection}>
        <Image
          src="/hero.png"
          alt="Mountain Landscape"
          width={1000}
          height={400}
          className={styles.heroImage}
          priority
        />
        <div className={styles.heroOverlay} />
        <div className={styles.slantDivider} />

        <div className={styles.monthLabel}>
          <div className={styles.yearText}>{currentDate.getFullYear()}</div>
          <div className={styles.monthText}>{formatMonthName(currentDate.getMonth())}</div>
        </div>
      </div>

      {/* Main Content Areas */}
      <div className={styles.mainContent}>
        <NotesSection />
        <CalendarGrid
          currentDate={currentDate}
          selectedRange={selectedRange}
          onDateClick={handleDateClick}
          onPrevMonth={prevMonth}
          onNextMonth={nextMonth}
          onClear={clearRange}
        />
      </div>
    </div>
  );
}
