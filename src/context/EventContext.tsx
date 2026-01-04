import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Event, Ticket } from '@/types/event';
import { v4 as uuidv4 } from 'uuid';

interface EventContextType {
  events: Event[];
  tickets: Ticket[];
  addEvent: (event: Omit<Event, 'id' | 'ticketsSold' | 'createdAt'>) => void;
  updateEvent: (id: string, event: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  bookTicket: (eventId: string, userId: string, quantity: number) => Ticket | null;
  getUserTickets: (userId: string) => Ticket[];
  getEventTickets: (eventId: string) => Ticket[];
  checkInTicket: (ticketId: string) => void;
  getEventById: (id: string) => Event | undefined;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

const sampleEvents: Event[] = [
  {
    id: '1',
    title: 'Neon Nights Music Festival',
    description: 'Experience the ultimate electronic music festival featuring world-renowned DJs and immersive light shows. Dance under the stars with thousands of music lovers.',
    date: '2026-02-15',
    time: '18:00',
    venue: 'Sunset Arena',
    address: '123 Festival Drive, Los Angeles, CA',
    price: 150,
    capacity: 5000,
    ticketsSold: 3247,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    ],
    category: 'Music',
    organizer: 'Neon Productions',
    createdAt: '2025-12-01',
  },
  {
    id: '2',
    title: 'Tech Innovation Summit 2026',
    description: 'Join industry leaders and innovators for a day of inspiring talks, networking, and hands-on workshops exploring the future of technology.',
    date: '2026-03-20',
    time: '09:00',
    venue: 'Tech Convention Center',
    address: '456 Innovation Blvd, San Francisco, CA',
    price: 299,
    capacity: 2000,
    ticketsSold: 1856,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
    ],
    category: 'Technology',
    organizer: 'TechForward Inc',
    createdAt: '2025-12-05',
  },
  {
    id: '3',
    title: 'Artisan Food & Wine Festival',
    description: 'Indulge in exquisite culinary creations from top chefs and sample premium wines from around the world in a beautiful outdoor setting.',
    date: '2026-04-10',
    time: '12:00',
    venue: 'Vineyard Gardens',
    address: '789 Gourmet Lane, Napa Valley, CA',
    price: 175,
    capacity: 1500,
    ticketsSold: 892,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    ],
    category: 'Food & Drink',
    organizer: 'Culinary Events Co',
    createdAt: '2025-12-10',
  },
  {
    id: '4',
    title: 'Stand-Up Comedy Night',
    description: 'Laugh until your sides hurt with an incredible lineup of comedy superstars performing their best material live on stage.',
    date: '2026-02-28',
    time: '20:00',
    venue: 'The Laugh Factory',
    address: '321 Comedy Way, New York, NY',
    price: 65,
    capacity: 500,
    ticketsSold: 423,
    image: 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=800&q=80',
    ],
    category: 'Comedy',
    organizer: 'Comedy Central Live',
    createdAt: '2025-12-15',
  },
  {
    id: '5',
    title: 'Marathon City Run 2026',
    description: 'Challenge yourself in the ultimate urban marathon experience. Run through iconic city landmarks and cross the finish line as a champion.',
    date: '2026-05-05',
    time: '06:00',
    venue: 'Downtown Start Line',
    address: 'Central Park, New York, NY',
    price: 85,
    capacity: 10000,
    ticketsSold: 7234,
    image: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=800&q=80',
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=800&q=80',
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
    ],
    category: 'Sports',
    organizer: 'RunCity Events',
    createdAt: '2025-12-20',
  },
  {
    id: '6',
    title: 'Digital Art Exhibition',
    description: 'Explore the intersection of art and technology in this groundbreaking exhibition featuring immersive digital installations and NFT galleries.',
    date: '2026-03-15',
    time: '10:00',
    venue: 'Modern Art Museum',
    address: '555 Gallery Street, Miami, FL',
    price: 45,
    capacity: 800,
    ticketsSold: 567,
    image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80',
      'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80',
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80',
    ],
    category: 'Art',
    organizer: 'Digital Canvas Collective',
    createdAt: '2025-12-22',
  },
];

export const EventProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    const storedTickets = localStorage.getItem('tickets');
    
    if (storedEvents) {
      // Check if stored events have gallery field, if not use sample events
      const parsedEvents = JSON.parse(storedEvents);
      if (parsedEvents.length > 0 && parsedEvents[0].gallery === undefined) {
        setEvents(sampleEvents);
        localStorage.setItem('events', JSON.stringify(sampleEvents));
      } else {
        setEvents(parsedEvents);
      }
    } else {
      setEvents(sampleEvents);
      localStorage.setItem('events', JSON.stringify(sampleEvents));
    }
    
    if (storedTickets) {
      setTickets(JSON.parse(storedTickets));
    }
  }, []);

  const saveEvents = (newEvents: Event[]) => {
    setEvents(newEvents);
    localStorage.setItem('events', JSON.stringify(newEvents));
  };

  const saveTickets = (newTickets: Ticket[]) => {
    setTickets(newTickets);
    localStorage.setItem('tickets', JSON.stringify(newTickets));
  };

  const addEvent = (eventData: Omit<Event, 'id' | 'ticketsSold' | 'createdAt'>) => {
    const newEvent: Event = {
      ...eventData,
      id: uuidv4(),
      ticketsSold: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    saveEvents([...events, newEvent]);
  };

  const updateEvent = (id: string, eventData: Partial<Event>) => {
    const updatedEvents = events.map(event =>
      event.id === id ? { ...event, ...eventData } : event
    );
    saveEvents(updatedEvents);
  };

  const deleteEvent = (id: string) => {
    const filteredEvents = events.filter(event => event.id !== id);
    saveEvents(filteredEvents);
  };

  const bookTicket = (eventId: string, userId: string, quantity: number): Ticket | null => {
    const event = events.find(e => e.id === eventId);
    if (!event || event.ticketsSold + quantity > event.capacity) {
      return null;
    }

    const existingTicket = tickets.find(t => t.eventId === eventId && t.userId === userId);
    if (existingTicket) {
      return null;
    }

    const ticket: Ticket = {
      id: uuidv4(),
      eventId,
      userId,
      quantity,
      totalPrice: event.price * quantity,
      purchaseDate: new Date().toISOString(),
      qrCode: `TICKET-${uuidv4().slice(0, 8).toUpperCase()}`,
      checkedIn: false,
    };

    saveTickets([...tickets, ticket]);
    updateEvent(eventId, { ticketsSold: event.ticketsSold + quantity });
    
    return ticket;
  };

  const getUserTickets = (userId: string): Ticket[] => {
    return tickets.filter(ticket => ticket.userId === userId);
  };

  const getEventTickets = (eventId: string): Ticket[] => {
    return tickets.filter(ticket => ticket.eventId === eventId);
  };

  const checkInTicket = (ticketId: string) => {
    const updatedTickets = tickets.map(ticket =>
      ticket.id === ticketId
        ? { ...ticket, checkedIn: true, checkedInAt: new Date().toISOString() }
        : ticket
    );
    saveTickets(updatedTickets);
  };

  const getEventById = (id: string): Event | undefined => {
    return events.find(event => event.id === id);
  };

  return (
    <EventContext.Provider value={{
      events,
      tickets,
      addEvent,
      updateEvent,
      deleteEvent,
      bookTicket,
      getUserTickets,
      getEventTickets,
      checkInTicket,
      getEventById,
    }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};
