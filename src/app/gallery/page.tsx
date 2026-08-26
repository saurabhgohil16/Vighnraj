import Gallery from "@/components/Gallery";
import { getCloudinaryGalleryMedia } from "@/lib/cloudinaryFetch";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Vighnraj Pandal",
  description: "Immersive media gallery of the Vighnraj Ganpati Pandal.",
};

export default async function GalleryPage() {
  const media = await getCloudinaryGalleryMedia();
  
  // Debugging log for terminal: View this in your Next.js server console
  console.log("--- CLOUDINARY GALLERY MEDIA FETCH ---", JSON.stringify(media, null, 2));

  // Fallback UI if data fetch returns empty or fails
  if (!media || media.length === 0) {
    return (
      <div className="flex flex-col min-h-[100dvh] items-center justify-center bg-transparent text-[#fdfbf6] text-center px-4">
        <h2 className="text-2xl font-bold font-heading">No media found.</h2>
        <p className="mt-2 opacity-80 font-sans">Upload photos and videos directly to your Cloudinary folders.</p>
      </div>
    );
  }

  // Media is already fully mapped by the backend utility in lib/cloudinaryFetch.ts
  return (
    <div className="flex flex-col min-h-[100dvh] bg-transparent">
      <Gallery initialMedia={media} />
    </div>
  );
}
