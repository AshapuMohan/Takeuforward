export type DateRange = {
  start: Date | null;
  end: Date | null;
};

export const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate();
};

export const getStartDayOfMonth = (year: number, month: number) => {
  return new Date(year, month, 1).getDay();
};

export const isSameDay = (d1: Date, d2: Date) => {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

export const isBetween = (date: Date, start: Date, end: Date) => {
  const d = new Date(date).setHours(0, 0, 0, 0);
  const s = new Date(start).setHours(0, 0, 0, 0);
  const e = new Date(end).setHours(0, 0, 0, 0);
  
  const min = Math.min(s, e);
  const max = Math.max(s, e);
  
  return d > min && d < max;
};

export const formatMonthName = (month: number) => {
  return new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(2000, month));
};

export const DAYS_OF_WEEK = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
