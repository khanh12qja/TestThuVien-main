"use client";
import React, { useState, useRef } from 'react';
import { useEditMode } from './EditModeProvider';
import { savePageImage } from '@/app/actions/content';
import { Camera, Loader2 } from 'lucide-react';
import Image from 'next/image';

interface EditableImageProps {
  id: string;
  defaultSrc: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
}

export default function EditableImage({
  id,
  defaultSrc,
  alt,
  className = "",
  fill = false,
  width,
  height,
  priority = false
}: EditableImageProps) {
  const { isEditMode, pageContent, updateContentLocal } = useEditMode();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const savedSrc = pageContent[id];
  const currentSrc = savedSrc !== undefined ? savedSrc : defaultSrc;

  const handleImageClick = () => {
    if (isEditMode && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const uploadedPath = await savePageImage(id, formData);
      if (uploadedPath) {
        updateContentLocal(id, uploadedPath);
      }
    } catch (error) {
      console.error("Failed to upload image", error);
      alert("Lỗi khi tải ảnh: " + error);
    } finally {
      setIsUploading(false);
    }
  };

  const imageElement = fill ? (
    <img
      src={currentSrc}
      alt={alt}
      className={`${className} absolute inset-0 w-full h-full object-cover ${isEditMode ? "group-hover:opacity-75 transition-opacity" : ""}`}
    />
  ) : (
    <img
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      className={`${className} ${isEditMode ? "group-hover:opacity-75 transition-opacity" : ""}`}
    />
  );

  if (!isEditMode) {
    return <>{imageElement}</>;
  }

  return (
    <div 
      onClick={handleImageClick}
      className={`relative group cursor-pointer overflow-hidden ${fill ? "w-full h-full" : "inline-block"}`}
      title="Click to change image"
    >
      {imageElement}

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-brand-primary/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center z-10">
        <div className="bg-white/95 text-brand-primary border border-brand-accent/20 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-[9px] font-black uppercase tracking-widest scale-90 group-hover:scale-100 transition-transform">
          {isUploading ? (
            <>
              <Loader2 size={12} className="animate-spin text-brand-accent" /> Tải lên...
            </>
          ) : (
            <>
              <Camera size={12} className="text-brand-accent" /> Đổi ảnh
            </>
          )}
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
        disabled={isUploading}
      />
    </div>
  );
}
