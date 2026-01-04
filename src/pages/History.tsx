import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useAuth } from '@/context/AuthContext';
import { useEvents } from '@/context/EventContext';
import { Calendar, MapPin, Clock } from 'lucide-react';

const History = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { tickets, events } = useEvents();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/attendee-login');
    } else if (user?.role !== 'attendee') {
      navigate('/dashboard');
    }
  }, [isAuthenticated, user, navigate]);

  const userTickets = tickets.filter(ticket => ticket.userId === user?.id);
  
  // Get past events (events that have already happened)
  const pastTickets = userTickets.filter(ticket => {
    const event = events.find(e => e.id === ticket.eventId);
    if (!event) return false;
    return new Date(event.date) < new Date();
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              Event History
            </h1>
            <p className="text-muted-foreground mb-8">
              Your past events and attended experiences
            </p>

            {pastTickets.length === 0 ? (
              <div
                className="text-center py-16 rounded-2xl"
                style={{
                  background: 'rgba(45, 84, 94, 0.4)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
              >
                <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No Past Events Yet
                </h3>
                <p className="text-muted-foreground">
                  Events you attend will appear here after they've ended.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {pastTickets.map((ticket) => {
                  const event = events.find(e => e.id === ticket.eventId);
                  if (!event) return null;

                  return (
                    <motion.div
                      key={ticket.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl p-6"
                      style={{
                        background: 'rgba(45, 84, 94, 0.4)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                      }}
                    >
                      <div className="flex flex-col md:flex-row gap-4">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full md:w-32 h-24 object-cover rounded-lg opacity-70"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-2">
                            {event.title}
                          </h3>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>{event.venue}</span>
                            </div>
                          </div>
                          <div className="mt-2">
                            <span className="text-xs px-2 py-1 rounded-full bg-muted/50 text-muted-foreground">
                              Attended
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default History;
