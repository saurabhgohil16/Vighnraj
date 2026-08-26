import HistoryTimeline from "@/components/HistoryTimeline";
import ElephantBackground from "@/components/ElephantBackground";
import { getHistoryMilestones } from "@/utils/sanityFetch";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "History | Vighnraj Pandal",
  description: "The historical timeline and milestones of the Vighnraj Pandal.",
};

export default async function HistoryPage() {
  const milestones = await getHistoryMilestones();

  // Debugging log for terminal: View this in your Next.js server console
  console.log("--- SANITY HISTORY MILESTONES FETCH ---", JSON.stringify(milestones, null, 2));

  // Fallback UI if data fetch returns empty or fails
  if (!milestones || milestones.length === 0) {
    return (
      <div className="flex flex-col min-h-[100dvh] items-center justify-center bg-transparent text-[#ffcc00] text-center px-4">
        <h2 className="text-2xl font-bold font-heading">No history found.</h2>
        <p className="mt-2 text-foreground/80 font-sans">Please check CMS connection and ensure documents are published.</p>
      </div>
    );
  }

  // Robustly format to match component props
  const formattedMilestones = milestones.map((item: any) => {
    // If using cloudinary.asset type, extract nested values if available
    const publicId = item.publicId || item.image?.public_id || item.imagePublicId || '';
    const photoUrl = item.url || item.image?.secure_url || item.photoUrl || item.imagePublicId || '';

    return {
      id: item._id,
      year: item.year?.toString() || 'Unknown',
      title: item.title || 'Untitled',
      description: item.description || '',
      photoUrl: photoUrl,
      publicId: publicId
    };
  });

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <ElephantBackground />
      <div className="relative z-20 flex flex-col w-full">
        <HistoryTimeline initialMilestones={formattedMilestones} />
      </div>
    </div>
  );
}
