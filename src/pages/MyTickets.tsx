import { motion } from 'framer-motion';
import { useEvents } from '@/context/EventContext';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { QRCodeSVG } from 'qrcode.react';
import { Calendar, MapPin, Clock, CheckCircle2, Ticket as TicketIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';

const MyTickets = () => {
  const { user, isAuthenticated } = useAuth();
  const { getUserTickets, getEventById } = useEvents();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/attendee-login');
    return null;
  }

  if (user?.role !== 'attendee') {
    navigate('/dashboard');
    return null;
  }

  const tickets = user ? getUserTickets(user.id) : [];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              My Tickets
            </h1>
            <p className="text-muted-foreground">
              Your upcoming events and tickets
            </p>
          </motion.div>

          {tickets.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 rounded-xl"
              style={{
                background: 'rgba(45, 84, 94, 0.4)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-4">
                <TicketIcon className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No tickets yet</h3>
              <p className="text-muted-foreground mb-6">
                Browse events and book your first ticket!
              </p>
              <Button variant="gradient" asChild>
                <Link to="/events">Explore Events</Link>
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {tickets.map((ticket, index) => {
                const event = getEventById(ticket.eventId);
                if (!event) return null;

                return (
                  <motion.div
                    key={ticket.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="rounded-xl border border-border/30 overflow-hidden"
                    style={{
                      background: 'rgba(45, 84, 94, 0.4)',
                      backdropFilter: 'blur(12px)',
                    }}
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Event Image */}
                      <div className="md:w-64 h-48 md:h-auto relative">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                        {ticket.checkedIn && (
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-success text-success-foreground">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Checked In
                            </Badge>
                          </div>
                        )}
                      </div>

                      {/* Ticket Info */}
                      <div className="flex-1 p-6">
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                          <div>
                            <h3 className="text-xl font-display font-bold text-foreground mb-3">
                              {event.title}
                            </h3>
                            
                            <div className="space-y-2 mb-4">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Calendar className="w-4 h-4" />
                                <span>{formatDate(event.date)}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                <span>{event.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="w-4 h-4" />
                                <span>{event.venue}</span>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Tickets:</span>
                                <span className="text-foreground font-medium ml-1">{ticket.quantity}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Total Paid:</span>
                                <span className="text-foreground font-medium ml-1">${ticket.totalPrice}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Order ID:</span>
                                <span className="text-foreground font-mono text-xs ml-1">{ticket.qrCode}</span>
                              </div>
                            </div>
                          </div>

                          {/* QR Code */}
                          <div className="bg-secondary/50 p-4 rounded-xl text-center">
                            <QRCodeSVG
                              value={ticket.qrCode}
                              size={120}
                              bgColor="transparent"
                              fgColor="hsl(var(--foreground))"
                            />
                            <p className="text-xs text-muted-foreground mt-2">
                              Show at entry
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MyTickets;
