import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface EventGalleryProps {
  images: string[];
  title?: string;
}

const EventGallery: React.FC<EventGalleryProps> = ({ images, title = 'Event' }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [lightboxRef, lightboxApi] = useEmblaCarousel({ loop: true, startIndex: selectedIndex });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  
  const scrollPrevLightbox = useCallback(() => lightboxApi?.scrollPrev(), [lightboxApi]);
  const scrollNextLightbox = useCallback(() => lightboxApi?.scrollNext(), [lightboxApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (lightboxApi && lightboxOpen) {
      lightboxApi.scrollTo(selectedIndex, true);
    }
  }, [lightboxApi, lightboxOpen, selectedIndex]);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  if (images.length === 0) return null;

  if (images.length === 1) {
    return (
      <div 
        className="relative h-[50vh] min-h-[400px] cursor-zoom-in group"
        onClick={() => openLightbox(0)}
      >
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="glass" size="icon" className="rounded-full">
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Lightbox for single image */}
        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-background/95 backdrop-blur-xl border-border">
            <VisuallyHidden>
              <DialogTitle>Image Gallery</DialogTitle>
            </VisuallyHidden>
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center justify-center h-[90vh]">
              <img
                src={images[0]}
                alt={title}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <>
      {/* Main Carousel */}
      <div className="relative h-[50vh] min-h-[400px] group">
        <div className="overflow-hidden h-full" ref={emblaRef}>
          <div className="flex h-full">
            {images.map((image, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] min-w-0 h-full cursor-zoom-in"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image}
                  alt={`${title} - ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent pointer-events-none" />

        {/* Navigation Arrows */}
        <button
          onClick={(e) => { e.stopPropagation(); scrollPrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); scrollNext(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
        >
          <ChevronRight className="w-6 h-6 text-foreground" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => { e.stopPropagation(); emblaApi?.scrollTo(index); }}
              className={`w-2 h-2 rounded-full transition-all ${
                index === selectedIndex
                  ? 'bg-primary w-6'
                  : 'bg-foreground/40 hover:bg-foreground/60'
              }`}
            />
          ))}
        </div>

        {/* Image Counter */}
        <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-background/80 text-sm font-medium text-foreground">
          {selectedIndex + 1} / {images.length}
        </div>

        {/* Zoom Icon */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="glass" size="icon" className="rounded-full">
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="container mx-auto px-4 -mt-16 relative z-10 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                index === selectedIndex
                  ? 'border-primary ring-2 ring-primary/30'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-background/95 backdrop-blur-xl border-border">
          <VisuallyHidden>
            <DialogTitle>Image Gallery</DialogTitle>
          </VisuallyHidden>
          {/* Close Button */}
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>

          {/* Lightbox Carousel */}
          <div className="overflow-hidden h-[90vh]" ref={lightboxRef}>
            <div className="flex h-full">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 h-full flex items-center justify-center p-8"
                >
                  <img
                    src={image}
                    alt={`${title} - ${index + 1}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Lightbox Navigation */}
          <button
            onClick={scrollPrevLightbox}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>
          <button
            onClick={scrollNextLightbox}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EventGallery;
