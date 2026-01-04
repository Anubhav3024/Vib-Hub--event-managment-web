import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '@/context/EventContext';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GalleryUpload from '@/components/upload/GalleryUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Calendar, MapPin, DollarSign, Users, Images } from 'lucide-react';

const CreateEvent = () => {
  const navigate = useNavigate();
  const { addEvent } = useEvents();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    address: '',
    price: '',
    capacity: '',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    gallery: [] as string[],
    category: '',
  });

  if (!isAuthenticated) {
    navigate('/organizer-login');
    return null;
  }

  if (user?.role !== 'organizer') {
    navigate('/events');
    return null;
  }

  const categories = ['Music', 'Technology', 'Food & Drink', 'Comedy', 'Sports', 'Art', 'Business', 'Education'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.date || !formData.venue || !formData.price || !formData.capacity || !formData.category) {
      toast({
        title: 'Missing Fields',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    addEvent({
      title: formData.title,
      description: formData.description,
      date: formData.date,
      time: formData.time,
      venue: formData.venue,
      address: formData.address,
      image: formData.gallery[0] || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
      gallery: formData.gallery,
      category: formData.category,
      price: parseFloat(formData.price),
      capacity: parseInt(formData.capacity),
      organizer: user.name,
    });

    toast({
      title: 'Event Created! 🎉',
      description: 'Your event has been published successfully.',
    });

    navigate('/dashboard');
  };

  const handleChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              Create New Event
            </h1>
            <p className="text-muted-foreground">
              Fill in the details to publish your event
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Basic Info */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="text-xl font-display font-semibold text-foreground mb-6">
                Basic Information
              </h2>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-foreground">Event Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="Enter event title"
                    className="mt-2 bg-secondary border-border text-foreground"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-foreground">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Describe your event..."
                    className="mt-2 bg-secondary border-border text-foreground min-h-[120px]"
                  />
                </div>

                <div>
                  <Label htmlFor="category" className="text-foreground">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleChange('category', value)}
                  >
                    <SelectTrigger className="mt-2 bg-secondary border-border text-foreground">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-foreground flex items-center gap-2 mb-3">
                    <Images className="w-4 h-4" />
                    Event Gallery
                  </Label>
                  <GalleryUpload
                    images={formData.gallery}
                    onImagesChange={(urls) => handleChange('gallery', urls)}
                    maxImages={6}
                  />
                </div>
              </div>
            </div>

            {/* Date & Location */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="text-xl font-display font-semibold text-foreground mb-6">
                Date & Location
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date" className="text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date *
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    className="mt-2 bg-secondary border-border text-foreground"
                  />
                </div>

                <div>
                  <Label htmlFor="time" className="text-foreground">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                    className="mt-2 bg-secondary border-border text-foreground"
                  />
                </div>

                <div>
                  <Label htmlFor="venue" className="text-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Venue *
                  </Label>
                  <Input
                    id="venue"
                    value={formData.venue}
                    onChange={(e) => handleChange('venue', e.target.value)}
                    placeholder="Venue name"
                    className="mt-2 bg-secondary border-border text-foreground"
                  />
                </div>

                <div>
                  <Label htmlFor="address" className="text-foreground">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="Full address"
                    className="mt-2 bg-secondary border-border text-foreground"
                  />
                </div>
              </div>
            </div>

            {/* Tickets */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="text-xl font-display font-semibold text-foreground mb-6">
                Tickets & Pricing
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price" className="text-foreground flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Ticket Price *
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => handleChange('price', e.target.value)}
                    placeholder="0.00"
                    className="mt-2 bg-secondary border-border text-foreground"
                  />
                </div>

                <div>
                  <Label htmlFor="capacity" className="text-foreground flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Capacity *
                  </Label>
                  <Input
                    id="capacity"
                    type="number"
                    min="1"
                    value={formData.capacity}
                    onChange={(e) => handleChange('capacity', e.target.value)}
                    placeholder="Max attendees"
                    className="mt-2 bg-secondary border-border text-foreground"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex gap-4 justify-end">
              <Button type="button" variant="outline" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button type="submit" variant="gradient" size="lg">
                Publish Event
              </Button>
            </div>
          </motion.form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CreateEvent;
