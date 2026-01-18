
export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  imageUrl: string;
  category: 'Music' | 'Academic' | 'Social' | 'Sports';
}

export interface PastEvent {
  id: string;
  title: string;
  year: string;
  imageUrl: string;
  summary: string;
}

export enum NavigationTab {
  HOME = 'home',
  CALENDAR = 'calendar',
  CONTACT = 'contact',
  ACCOUNT = 'account'
}
