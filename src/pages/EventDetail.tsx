import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEvents } from '@/context/EventContext';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EventGallery from '@/components/events/EventGallery';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Minus,
  Plus,
  ArrowLeft,
  Share2,
  Heart,
  Ticket,
} from 'lucide-react';

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getEventById, bookTicket, getUserTickets } = useEvents();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const event = getEventById(id || '');

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Event not found</h1>
          <Button onClick={() => navigate('/events')}>Back to Events</Button>
        </div>
      </div>
    );
  }

  const availableTickets = event.capacity - event.ticketsSold;
  const percentageSold = (event.ticketsSold / event.capacity) * 100;
  const hasUserBooked = user ? getUserTickets(user.id).some(t => t.eventId === event.id) : false;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= Math.min(10, availableTickets)) {
      setQuantity(newQuantity);
    }
  };

  const handleBooking = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (hasUserBooked) {
      toast({
        title: 'Already Booked',
        description: 'You have already booked tickets for this event.',
        variant: 'destructive',
      });
      return;
    }

    const ticket = bookTicket(event.id, user!.id, quantity);
    if (ticket) {
      toast({
        title: 'Booking Successful! 🎉',
        description: `You've booked ${quantity} ticket(s) for ${event.title}`,
      });
      navigate('/my-tickets');
    } else {
      toast({
        title: 'Booking Failed',
        description: 'Unable to complete your booking. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 pb-12">
        {/* Hero Gallery */}
        <EventGallery 
          images={event.gallery?.length > 0 ? event.gallery : [event.image]} 
          title={event.title} 
        />
        
        {/* Back Button - positioned over gallery */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="fixed top-24 left-4 md:left-8 z-20 flex items-center gap-2 px-3 py-2 rounded-full bg-background/80 backdrop-blur-sm text-foreground/80 hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </motion.button>

        <div className="container mx-auto px-4 -mt-32 relative z-10">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2"
            >
              {/* Event Info Card */}
              <div 
                className="rounded-xl p-6 md:p-8 border border-border/30 mb-6"
                style={{
                  background: 'rgba(45, 84, 94, 0.4)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary/90 text-primary-foreground">
                    {event.category}
                  </Badge>
                  {percentageSold > 80 && (
                    <Badge variant="destructive">Almost Sold Out</Badge>
                  )}
                </div>

                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                  {event.title}
                </h1>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="text-foreground font-medium">{formatDate(event.date)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="text-foreground font-medium">{event.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground md:col-span-2">
                    <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="text-foreground font-medium">{event.venue}</p>
                      <p className="text-sm text-muted-foreground">{event.address}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h2 className="text-xl font-display font-semibold text-foreground mb-3">
                    About This Event
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="border-t border-border pt-6 mt-6">
                  <h2 className="text-xl font-display font-semibold text-foreground mb-3">
                    Organizer
                  </h2>
                  <p className="text-muted-foreground">{event.organizer}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button variant="outline" size="lg" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
                <Button variant="outline" size="lg" className="gap-2">
                  <Heart className="w-4 h-4" />
                  Save
                </Button>
              </div>
            </motion.div>

            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:sticky lg:top-24 h-fit"
            >
              <div 
                className="rounded-xl p-6 border border-border/30"
                style={{
                  background: 'rgba(45, 84, 94, 0.4)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-display font-bold text-foreground">
                    ${event.price}
                  </span>
                  <span className="text-muted-foreground">per ticket</span>
                </div>

                {/* Capacity */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{availableTickets} tickets left</span>
                    </div>
                    <span className="text-primary font-medium">{Math.round(percentageSold)}% sold</span>
                  </div>
                  <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                      style={{ width: `${percentageSold}%` }}
                    />
                  </div>
                </div>

                {hasUserBooked ? (
                  <div className="text-center py-4">
                    <Ticket className="w-8 h-8 text-success mx-auto mb-2" />
                    <p className="text-success font-medium">You're going!</p>
                    <Button
                      variant="outline"
                      className="mt-4 w-full"
                      onClick={() => navigate('/my-tickets')}
                    >
                      View Your Tickets
                    </Button>
                  </div>
                ) : (
                  <>
                    {/* Quantity Selector */}
                    <div className="mb-6">
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Number of Tickets
                      </label>
                      <div className="flex items-center justify-between bg-secondary/50 rounded-lg p-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleQuantityChange(-1)}
                          disabled={quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="text-lg font-semibold text-foreground">{quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleQuantityChange(1)}
                          disabled={quantity >= Math.min(10, availableTickets)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="flex items-center justify-between py-4 border-t border-border mb-6">
                      <span className="text-muted-foreground">Total</span>
                      <span className="text-2xl font-display font-bold text-foreground">
                        ${(event.price * quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Book Button */}
                    <Button
                      variant="gradient"
                      size="xl"
                      className="w-full"
                      onClick={handleBooking}
                      disabled={availableTickets === 0}
                    >
                      {availableTickets === 0 ? 'Sold Out' : 'Book Now'}
                    </Button>
                  </>
                )}

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Secure checkout • Instant confirmation
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EventDetail;
