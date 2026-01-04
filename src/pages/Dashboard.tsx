import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useEvents } from '@/context/EventContext';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Plus,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  Ticket,
  ArrowUpRight,
  Edit,
  Trash2,
  QrCode,
  CheckCircle2,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { QRCodeSVG } from 'qrcode.react';
import { useToast } from '@/hooks/use-toast';

const Dashboard = () => {
  const navigate = useNavigate();
  const { events, tickets, deleteEvent, getEventTickets, checkInTicket } = useEvents();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [scanInput, setScanInput] = useState('');

  if (!isAuthenticated || user?.role !== 'organizer') {
    navigate('/login');
    return null;
  }

  // Stats
  const totalRevenue = tickets.reduce((sum, t) => sum + t.totalPrice, 0);
  const totalTicketsSold = tickets.reduce((sum, t) => sum + t.quantity, 0);
  const totalEvents = events.length;
  const checkedInCount = tickets.filter(t => t.checkedIn).length;

  // Chart data
  const revenueData = events.slice(0, 6).map(event => ({
    name: event.title.substring(0, 10) + '...',
    revenue: getEventTickets(event.id).reduce((sum, t) => sum + t.totalPrice, 0),
    tickets: event.ticketsSold,
  }));

  const categoryData = events.reduce((acc, event) => {
    const existing = acc.find(c => c.name === event.category);
    if (existing) {
      existing.value += event.ticketsSold;
    } else {
      acc.push({ name: event.category, value: event.ticketsSold });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const COLORS = ['#FF6B35', '#FF4081', '#7C3AED', '#3B82F6', '#10B981', '#F59E0B'];

  const handleDeleteEvent = (eventId: string) => {
    deleteEvent(eventId);
    toast({
      title: 'Event Deleted',
      description: 'The event has been removed.',
    });
  };

  const handleCheckIn = () => {
    const ticket = tickets.find(t => t.qrCode === scanInput);
    if (ticket) {
      if (ticket.checkedIn) {
        toast({
          title: 'Already Checked In',
          description: 'This ticket has already been used.',
          variant: 'destructive',
        });
      } else {
        checkInTicket(ticket.id);
        toast({
          title: 'Check-in Successful! ✓',
          description: 'Guest has been checked in.',
        });
      }
    } else {
      toast({
        title: 'Invalid Ticket',
        description: 'Ticket not found. Please try again.',
        variant: 'destructive',
      });
    }
    setScanInput('');
  };

  const stats = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: '+12.5%',
    },
    {
      label: 'Tickets Sold',
      value: totalTicketsSold.toLocaleString(),
      icon: Ticket,
      change: '+8.2%',
    },
    {
      label: 'Active Events',
      value: totalEvents.toString(),
      icon: Calendar,
      change: '+2',
    },
    {
      label: 'Check-ins',
      value: checkedInCount.toString(),
      icon: Users,
      change: '+24',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
                Dashboard
              </h1>
              <p className="text-muted-foreground">
                Welcome back, {user?.name}! Here's your event overview.
              </p>
            </div>
            <div className="flex gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <QrCode className="w-4 h-4" />
                    Scan Ticket
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="text-foreground">Check-in Guest</DialogTitle>
                    <DialogDescription className="text-muted-foreground">
                      Enter or scan the ticket QR code to check in a guest.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <input
                      type="text"
                      value={scanInput}
                      onChange={(e) => setScanInput(e.target.value)}
                      placeholder="Enter ticket code (e.g., TICKET-XXXXXXXX)"
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <Button onClick={handleCheckIn} variant="gradient" className="w-full">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Check In
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="gradient" asChild className="gap-2">
                <Link to="/create-event">
                  <Plus className="w-4 h-4" />
                  Create Event
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 border border-border/50"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="text-xs font-medium text-success flex items-center gap-1">
                    {stat.change}
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
                <p className="text-2xl font-display font-bold text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl p-6 border border-border/50"
            >
              <h3 className="text-lg font-display font-semibold text-foreground mb-4">
                Revenue by Event
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--foreground))',
                    }}
                  />
                  <Bar dataKey="revenue" fill="url(#colorRevenue)" radius={[4, 4, 0, 0]} />
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Category Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl p-6 border border-border/50"
            >
              <h3 className="text-lg font-display font-semibold text-foreground mb-4">
                Tickets by Category
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--foreground))',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-3 justify-center mt-4">
                {categoryData.map((cat, index) => (
                  <div key={cat.name} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-xs text-muted-foreground">{cat.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Events List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-2xl border border-border/50"
          >
            <div className="p-6 border-b border-border/50">
              <h3 className="text-lg font-display font-semibold text-foreground">
                Your Events
              </h3>
            </div>
            <div className="divide-y divide-border/50">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="p-4 md:p-6 flex flex-col md:flex-row md:items-center gap-4"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full md:w-24 h-32 md:h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{event.title}</h4>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span>{event.date}</span>
                      <span>•</span>
                      <span>{event.venue}</span>
                      <span>•</span>
                      <span>{event.ticketsSold}/{event.capacity} sold</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        ${getEventTickets(event.id).reduce((sum, t) => sum + t.totalPrice, 0)}
                      </p>
                      <p className="text-xs text-muted-foreground">revenue</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link to={`/events/${event.id}`}>
                          <Edit className="w-4 h-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive"
                        onClick={() => handleDeleteEvent(event.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
