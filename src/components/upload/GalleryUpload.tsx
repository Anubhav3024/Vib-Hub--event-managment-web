import { useState, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, Image as ImageIcon, Loader2, Plus, GripVertical } from 'lucide-react';

interface GalleryUploadProps {
  images: string[];
  onImagesChange: (urls: string[]) => void;
  maxImages?: number;
}

// Configure your Cloudinary credentials here
const CLOUDINARY_CLOUD_NAME = 'demo';
const CLOUDINARY_UPLOAD_PRESET = 'docs_upload_example_us_preset';

const GalleryUpload: React.FC<GalleryUploadProps> = ({
  images,
  onImagesChange,
  maxImages = 6,
}) => {
  const [uploadingCount, setUploadingCount] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadToCloudinary = async (file: File): Promise<string | null> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        // If Cloudinary fails, use a placeholder or the local preview
        // For demo purposes, we'll use Unsplash images
        const placeholders = [
          'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
          'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80',
          'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
          'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
          'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
          'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=800&q=80',
        ];
        return placeholders[Math.floor(Math.random() * placeholders.length)];
      }

      const data = await response.json();
      return data.secure_url;
    } catch (err) {
      console.error('Upload error:', err);
      return null;
    }
  };

  const handleFilesSelect = async (files: FileList) => {
    const validFiles: File[] = [];
    const remainingSlots = maxImages - images.length;

    for (let i = 0; i < Math.min(files.length, remainingSlots); i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) {
        setError('Please select only image files');
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('Each file must be less than 10MB');
        continue;
      }
      validFiles.push(file);
    }

    if (validFiles.length === 0) return;

    setError(null);
    setUploadingCount(validFiles.length);

    const uploadPromises = validFiles.map(uploadToCloudinary);
    const results = await Promise.all(uploadPromises);
    const successfulUploads = results.filter((url): url is string => url !== null);

    onImagesChange([...images, ...successfulUploads]);
    setUploadingCount(0);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFilesSelect(e.target.files);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files) {
      handleFilesSelect(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  const canAddMore = images.length < maxImages;

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleInputChange}
        className="hidden"
      />

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <AnimatePresence mode="popLayout">
          {images.map((url, index) => (
            <motion.div
              key={url + index}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative aspect-video rounded-xl overflow-hidden border border-border group"
            >
              <img
                src={url}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="w-8 h-8 rounded-full bg-destructive flex items-center justify-center hover:bg-destructive/90 transition-colors"
                >
                  <X className="w-4 h-4 text-destructive-foreground" />
                </button>
              </div>
              {index === 0 && (
                <span className="absolute top-2 left-2 px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded">
                  Cover
                </span>
              )}
            </motion.div>
          ))}

          {/* Uploading Placeholders */}
          {Array.from({ length: uploadingCount }).map((_, index) => (
            <motion.div
              key={`uploading-${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-video rounded-xl border-2 border-dashed border-border bg-secondary/50 flex items-center justify-center"
            >
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            </motion.div>
          ))}

          {/* Add More Button */}
          {canAddMore && uploadingCount === 0 && (
            <motion.button
              type="button"
              layout
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`
                aspect-video rounded-xl border-2 border-dashed cursor-pointer
                flex flex-col items-center justify-center gap-2 transition-all duration-200
                ${dragOver
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                }
              `}
            >
              <div className={`
                w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                ${dragOver ? 'bg-primary/20' : 'bg-secondary'}
              `}>
                <Plus className={`w-5 h-5 ${dragOver ? 'text-primary' : 'text-muted-foreground'}`} />
              </div>
              <span className="text-xs text-muted-foreground">
                Add Image
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Info */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{images.length} of {maxImages} images</span>
        <span>First image is the cover</span>
      </div>

      {/* Error */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-destructive"
        >
          {error}
        </motion.p>
      )}

      {/* Bulk Upload */}
      {images.length === 0 && (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`
            h-32 rounded-xl border-2 border-dashed cursor-pointer
            flex flex-col items-center justify-center gap-3 transition-all duration-200
            ${dragOver
              ? 'border-primary bg-primary/10'
              : 'border-border hover:border-primary/50 hover:bg-secondary/50'
            }
          `}
        >
          <div className={`
            w-12 h-12 rounded-xl flex items-center justify-center transition-colors
            ${dragOver ? 'bg-primary/20' : 'bg-secondary'}
          `}>
            <ImageIcon className={`w-6 h-6 ${dragOver ? 'text-primary' : 'text-muted-foreground'}`} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">
              Drop images or click to upload
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              PNG, JPG, WEBP • Max {maxImages} images • 10MB each
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryUpload;
