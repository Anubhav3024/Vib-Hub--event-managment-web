import { motion } from 'framer-motion';
import { Calendar, QrCode, BarChart3, CreditCard, Users, Shield } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Calendar,
      title: 'Easy Event Creation',
      description: 'Create stunning event pages in minutes with our intuitive event builder.',
    },
    {
      icon: QrCode,
      title: 'QR Code Tickets',
      description: 'Generate unique QR codes for each ticket for fast and secure check-in.',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Track sales, attendance, and revenue with powerful dashboard insights.',
    },
    {
      icon: CreditCard,
      title: 'Secure Payments',
      description: 'Accept payments safely with Razorpay integration and instant payouts.',
    },
    {
      icon: Users,
      title: 'Attendee Management',
      description: 'Manage your guest list, send updates, and handle check-ins seamlessly.',
    },
    {
      icon: Shield,
      title: 'Fraud Protection',
      description: 'Prevent duplicate bookings and ticket fraud with advanced validation.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Everything You Need to{' '}
            <span className="text-gradient-accent">Succeed</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Powerful tools designed to help you create, manage, and grow your events with ease.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
