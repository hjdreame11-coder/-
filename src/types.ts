export type Status = 'new' | 'consulting' | 'reserved' | 'completed';

export interface Inquiry {
  id?: string;
  name: string;
  phone: string;
  destination: string;
  period: string;
  departure: string;
  peopleCount: number;
  budget: string;
  content: string;
  status: Status;
  createdAt: any; // Server Timestamp
}

export interface Appointment {
  id?: string;
  name: string;
  phone: string;
  date: string; // YYYY-MM-DD
  time: string;
  content: string;
  status: Status;
  createdAt: any; // Server Timestamp
}

export interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
  badge?: string;
}
