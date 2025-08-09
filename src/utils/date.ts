import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date, formatString: string = 'yyyy-MM-dd'): string => {
  return format(date, formatString);
};

export const parseDate = (dateString: string, formatString: string = 'yyyy-MM-dd'): Date => {
  return parseISO(dateString);
};

export const addDays = (date: Date, days: number): Date => {
  return new Date(date.setDate(date.getDate() + days));
};