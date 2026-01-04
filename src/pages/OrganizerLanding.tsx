import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Footer from '@/components/layout/Footer';
import { 
  ArrowRight, 
  BarChart3, 
  Calendar, 
  CreditCard, 
  QrCode, 
  Sparkles, 
  TrendingUp, 
  Users, 
  Zap,
  CheckCircle2,
  DollarSign,
  Globe
} from 'lucide-react';

const OrganizerLanding = () => {
  const features = [
    {
      icon: Calendar,
      title: 'Easy Event Creation',
      description: 'Create and publish events in minutes with our intuitive event builder.',
    },
    {
      icon: CreditCard,
      title: 'Secure Payments',
      description: 'Accept payments seamlessly with built-in payment processing.',
    },
    {
      icon: QrCode,
      title: 'QR Check-in',
      description: 'Fast attendee check-in with QR code scanning technology.',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Track ticket sales, revenue, and attendance in real-time.',
    },
    {
      icon: Users,
      title: 'Attendee Management',
      description: 'Manage your guest list and communicate with attendees easily.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Reach audiences worldwide with our marketing tools.',
    },
  ];

  const stats = [
    { value: '50K+', label: 'Events Hosted' },
    { value: '$10M+', label: 'Revenue Generated' },
    { value: '98%', label: 'Satisfaction Rate' },
  ];

  const pricingFeatures = [
    'Unlimited events',
    'Real-time analytics dashboard',
    'QR code check-in system',
    'Custom event pages',
    'Attendee management',
    'Email notifications',
    'Revenue tracking',
    '24/7 Support',
  ];

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20"
        style={{
          background: 'rgba(18, 52, 59, 0.6)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
      >
        <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-display font-bold">
              <span className="text-white">Event</span>
              <span className="text-primary">Hub</span>
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
              For Organizers
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/organizer-login">Sign In</Link>
            </Button>
            <Button variant="gradient" size="sm" asChild>
              <Link to="/organizer-login">Start Hosting</Link>
            </Button>
          </div>
        </nav>
      </motion.header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-glow" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

          <div className="container mx-auto px-4 pt-24 pb-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">The #1 Platform for Event Organizers</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6"
              >
                <span className="text-foreground">Turn Your Events Into</span>
                <br />
                <span className="text-gradient-primary">Profitable Experiences</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
              >
                Create, manage, and sell tickets for your events with powerful tools designed for organizers. 
                Start free and only pay when you succeed.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              >
                <Button variant="gradient" size="xl" asChild>
                  <Link to="/organizer-login" className="gap-2">
                    Start Hosting Free
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <Link to="#features">See Features</Link>
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-3 gap-8 max-w-lg mx-auto"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-display font-bold text-foreground mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
                Everything You Need to <span className="text-gradient-primary">Succeed</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Powerful tools and features designed to help you create amazing events and maximize your revenue.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl"
                  style={{
                    background: 'rgba(45, 84, 94, 0.4)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                  }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
                How It <span className="text-gradient-primary">Works</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Get started in three simple steps
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { step: '01', title: 'Create Your Event', description: 'Set up your event with our easy-to-use builder. Add details, images, and ticket types.' },
                { step: '02', title: 'Sell Tickets', description: 'Share your event and start selling tickets. Track sales in real-time from your dashboard.' },
                { step: '03', title: 'Host & Earn', description: 'Check in attendees with QR codes and receive your earnings directly to your account.' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="text-center"
                >
                  <div className="text-6xl font-display font-bold text-primary/20 mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-lg mx-auto"
            >
              <div
                className="p-8 rounded-3xl text-center"
                style={{
                  background: 'rgba(45, 84, 94, 0.4)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
                  <Zap className="w-4 h-4" />
                  Simple Pricing
                </div>
                <h3 className="text-3xl font-display font-bold text-foreground mb-2">Free to Start</h3>
                <p className="text-muted-foreground mb-6">Only pay a small fee when you sell tickets</p>
                
                <div className="flex items-baseline justify-center gap-1 mb-8">
                  <span className="text-5xl font-display font-bold text-foreground">2.5%</span>
                  <span className="text-muted-foreground">+ $0.99 per ticket</span>
                </div>

                <ul className="space-y-3 mb-8 text-left">
                  {pricingFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button variant="gradient" size="lg" className="w-full" asChild>
                  <Link to="/organizer-login" className="gap-2">
                    Get Started Free
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-primary opacity-90" />
              <div className="relative z-10 py-16 px-8 md:py-20 md:px-12 text-center">
                <TrendingUp className="w-16 h-16 text-primary-foreground mx-auto mb-6" />
                <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-6">
                  Ready to Grow Your Events?
                </h2>
                <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
                  Join thousands of successful organizers who trust EventHub to power their events.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="xl" 
                    className="bg-background text-primary hover:bg-background/90"
                    asChild
                  >
                    <Link to="/organizer-login" className="gap-2">
                      Start Hosting Today
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default OrganizerLanding;
