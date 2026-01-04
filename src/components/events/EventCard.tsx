import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Event } from '@/types/event';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface EventCardProps {
  event: Event;
  index?: number;
}

const EventCard: React.FC<EventCardProps> = ({ event, index = 0 }) => {
  const availableTickets = event.capacity - event.ticketsSold;
  const percentageSold = (event.ticketsSold / event.capacity) * 100;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative rounded-xl overflow-hidden card-hover border border-primary/20 backdrop-blur-md"
      style={{
        background: 'rgba(45, 84, 94, 0.4)',
      }}
    >
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Category Badge */}
        <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground text-xs">
          {event.category}
        </Badge>

        {/* Price */}
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-0.5">
          <span className="font-display font-bold text-sm text-white">${event.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-base text-white mb-1.5 group-hover:text-primary transition-colors line-clamp-1">
          {event.title}
        </h3>

        <div className="flex items-center gap-3 text-xs text-white/80 mb-2">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span className="truncate max-w-[100px]">{event.venue}</span>
          </div>
        </div>

        {/* Capacity indicator */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <div className="flex items-center gap-1 text-white/70">
              <Users className="w-3 h-3" />
              <span>{availableTickets} left</span>
            </div>
            <span className="text-primary font-medium">{Math.round(percentageSold)}%</span>
          </div>
          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentageSold}%` }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-full bg-gradient-primary rounded-full"
            />
          </div>
        </div>

        <Link to={`/events/${event.id}`}>
          <Button variant="outline" size="sm" className="w-full text-xs border-primary/40 bg-transparent hover:bg-primary/20 text-white hover:text-white">
            <span>View Event</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default EventCard;
