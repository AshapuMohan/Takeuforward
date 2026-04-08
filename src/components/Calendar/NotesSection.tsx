'use client';

import { useState, useEffect } from 'react';
import styles from './Calendar.module.css';
import { StickyNote } from 'lucide-react';

export default function NotesSection() {
  const [notes, setNotes] = useState('');

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('calendar-notes');
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  // Save notes to localStorage on change
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setNotes(value);
    localStorage.setItem('calendar-notes', value);
  };

  return (
    <div className={styles.notesSection}>
      <div className={styles.notesHeader}>
        <StickyNote size={20} />
        <span>Notes</span>
      </div>
      <div className={styles.linedPaper}>
        <textarea 
          className={styles.notesArea}
          value={notes}
          onChange={handleChange}
          placeholder="Memos for this month..."
        />
      </div>
    </div>
  );
}
