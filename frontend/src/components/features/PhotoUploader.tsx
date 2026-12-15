"use client";

import { useState, useCallback, useRef } from "react";
import { Upload, X, ImageIcon } from "lucide-react";

interface PhotoUploaderProps {
  photos: File[];
  onPhotosChange: (photos: File[]) => void;
  maxPhotos?: number;
  maxSizeMB?: number;
}

export const PhotoUploader = ({
  photos,
  onPhotosChange,
  maxPhotos = 10,
  maxSizeMB = 5,
}: PhotoUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFiles = useCallback(
    (files: File[]): File[] => {
      setError(null);
      const valid: File[] = [];
      for (const file of files) {
        if (!file.type.startsWith("image/")) {
          setError("Only image files are allowed (JPG, PNG).");
          continue;
        }
        if (file.size > maxSizeMB * 1024 * 1024) {
          setError(`File "${file.name}" exceeds ${maxSizeMB}MB limit.`);
          continue;
        }
        valid.push(file);
      }
      return valid;
    },
    [maxSizeMB]
  );

  const addFiles = useCallback(
    (fileList: FileList | File[]) => {
      const files = Array.from(fileList);
      const validated = validateFiles(files);
      const remaining = maxPhotos - photos.length;
      if (validated.length > remaining) {
        setError(`Maximum ${maxPhotos} photos allowed.`);
      }
      const toAdd = validated.slice(0, remaining);
      if (toAdd.length > 0) {
        onPhotosChange([...photos, ...toAdd]);
      }
    },
    [photos, maxPhotos, onPhotosChange, validateFiles]
  );

  const removePhoto = (index: number) => {
    onPhotosChange(photos.filter((_, i) => i !== index));
    setError(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`
          relative flex flex-col items-center justify-center gap-3
          min-h-[220px] rounded-[var(--radius-md)] border-2 border-dashed
          cursor-pointer transition-all duration-200
          ${
            isDragging
              ? "border-teal bg-teal-50 scale-[1.01]"
              : "border-gray-300 hover:border-teal hover:bg-gray-50"
          }
        `}
      >
        <div
          className={`w-14 h-14 rounded-full flex items-center justify-center ${
            isDragging ? "bg-teal/10" : "bg-gray-100"
          }`}
        >
          <Upload
            className={`h-6 w-6 ${isDragging ? "text-teal" : "text-gray-400"}`}
          />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-charcoal">
            Drag & drop photos here
          </p>
          <p className="text-sm text-gray-500 mt-0.5">or click to browse</p>
        </div>
        <p className="text-xs text-gray-400">
          PNG, JPG up to {maxSizeMB}MB each · Max {maxPhotos} photos
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-error">{error}</p>
      )}

      {/* Photo grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="relative group aspect-square rounded-[var(--radius-md)] overflow-hidden bg-gray-100 border border-gray-200"
            >
              <img
                src={URL.createObjectURL(photo)}
                alt={`Upload ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removePhoto(index);
                }}
                className="absolute top-2 right-2 w-6 h-6 bg-white/90 rounded-full flex items-center justify-center
                           opacity-0 group-hover:opacity-100 transition-opacity
                           text-gray-600 hover:text-error hover:bg-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Count */}
      {photos.length > 0 && (
        <p className="text-xs text-gray-500">
          <ImageIcon className="inline h-3.5 w-3.5 mr-1" />
          {photos.length} of {maxPhotos} photos uploaded
        </p>
      )}
    </div>
  );
};
