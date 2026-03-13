'use client';

import { useState } from 'react';
import { useStorage } from '@/firebase';
import { uploadToCMS } from '@/lib/upload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, Loader2, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ImageUploaderProps {
  onUploadComplete: (url: string) => void;
  currentUrl?: string;
  folder: 'hero' | 'inventory' | 'solutions' | 'coverage';
}

export default function ImageUploader({ onUploadComplete, currentUrl, folder }: ImageUploaderProps) {
  const storage = useStorage();
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size (1MB limit for CMS sanity)
    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 2MB.",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);
    try {
      const path = `cms/${folder}/${crypto.randomUUID()}-${file.name}`;
      const url = await uploadToCMS(storage, path, file);
      onUploadComplete(url);
      toast({
        title: "Upload Successful",
        description: "Your image has been saved to storage.",
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload Failed",
        description: "Could not save image to storage.",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {currentUrl && (
        <div className="relative aspect-video w-full max-w-sm rounded-lg overflow-hidden border bg-muted">
          <img src={currentUrl} alt="Preview" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex items-center gap-4">
        <div className="relative">
          <Input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isUploading}
            className="hidden"
            id={`uploader-${folder}`}
          />
          <Button
            asChild
            variant="outline"
            disabled={isUploading}
            className="cursor-pointer"
          >
            <label htmlFor={`uploader-${folder}`}>
              {isUploading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Upload className="mr-2 h-4 w-4" />
              )}
              {currentUrl ? 'Change Image' : 'Upload Image'}
            </label>
          </Button>
        </div>
        {!currentUrl && !isUploading && (
          <span className="text-xs text-muted-foreground flex items-center">
            <ImageIcon className="mr-1 h-3 w-3" /> No image selected
          </span>
        )}
      </div>
    </div>
  );
}