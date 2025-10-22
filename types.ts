
export interface CalendarEvent {
  start: string;
  end: string;
  description: string;
  color: 'green' | 'yellow' | 'red';
}

export interface SemesterData {
  title: string;
  events: {
    date: string;
    description: string;
  }[];
}

export interface CustomDateStyle {
  backgroundColor: string;
  textColor: string;
  agenda: string;
  recurrence?: {
    type: 'none' | 'weekly' | 'monthly';
    until?: string; // YYYY-MM-DD
  };
}
