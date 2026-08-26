'use client';

import Image, { ImageProps } from 'next/image';

interface CloudinaryImageProps extends Omit<ImageProps, 'src'> {
  publicId: string;
}

/**
 * Reusable Next.js Image component optimized for Cloudinary.
 * Automatically handles WebP/AVIF format selection, quality auto-adjustment,
 * and generates a blur-up placeholder directly from the Cloudinary edge.
 */
export default function CloudinaryImage({ publicId, alt, ...props }: CloudinaryImageProps) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  
  if (!cloudName) {
    console.error('CRITICAL: NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set. Images will fail to load.');
  }

  // Gracefully handle if a full URL was passed instead of just a public_id
  let cleanPublicId = publicId;
  if (publicId && publicId.includes('res.cloudinary.com')) {
    try {
      const parts = publicId.split('/upload/');
      if (parts.length === 2) {
        // Strip out version number (e.g. v1623456789/) if present
        cleanPublicId = parts[1].replace(/^v\d+\//, '');
      }
    } catch (e) {
      console.error("Failed to parse Cloudinary URL:", publicId);
    }
  }

  // Debugging log for the browser console
  console.log(`[CloudinaryImage Debug] Rendering Photo:`, { original: publicId, clean: cleanPublicId, cloudName });

  const baseUrl = `https://res.cloudinary.com/${cloudName || 'demo'}/image/upload`;
  
  const cloudinaryLoader = ({ width, quality }: { width: number; quality?: number }) => {
    return `${baseUrl}/c_limit,w_${width},q_${quality || 'auto'},f_auto/${cleanPublicId}`;
  };

  const blurUrl = `${baseUrl}/c_limit,w_50,q_10,e_blur:1000,f_auto/${cleanPublicId}`;

  return (
    <Image
      {...props}
      src={cleanPublicId || 'placeholder'}
      alt={alt || "Gallery Photo"}
      loader={cloudinaryLoader}
      placeholder="blur"
      blurDataURL={blurUrl}
    />
  );
}
