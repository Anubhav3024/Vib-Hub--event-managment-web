export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  price: number;
  capacity: number;
  ticketsSold: number;
  image: string;
  gallery: string[];
  category: string;
  organizer: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  quantity: number;
  totalPrice: number;
  purchaseDate: string;
  qrCode: string;
  checkedIn: boolean;
  checkedInAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'attendee' | 'organizer';
  avatar?: string;
}

export interface BookingStats {
  totalTicketsSold: number;
  totalRevenue: number;
  totalEvents: number;
  averageAttendance: number;
}
