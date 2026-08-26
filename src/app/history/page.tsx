import HistoryTimeline from "@/components/HistoryTimeline";
import ElephantBackground from "@/components/ElephantBackground";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "History | Vighnraj Pandal",
  description: "The historical timeline and milestones of the Vighnraj Pandal.",
};

const historyData = [
  {
    id: "1",
    year: "2025",
    title: "Vighnraj Mahotsav 2025",
    description: "In 2025, Vighnraj Mandal celebrated the Ganpati Mahotsav with unprecedented grandeur. The sacred Aagman on 22nd August was marked by a majestic procession accompanied by traditional Dhol-Tasha, vibrant colors, and immense devotion. Thousands of devotees from across Surat gathered to seek blessings from the mesmerizing eco-friendly idol.",
    aagmanDate: "22 August 2025",
    visarganDate: "Anant Chaturdashi 2025",
    url: "https://res.cloudinary.com/upfoblhr/image/upload/v1787777497/ganpati.jpg"
  }
];

export default function HistoryPage() {
  const formattedMilestones = historyData.map((item) => ({
    id: item.id,
    year: item.year,
    title: item.title,
    description: item.description,
    photoUrl: item.url,
    aagmanDate: item.aagmanDate,
    visarganDate: item.visarganDate,
  }));

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <ElephantBackground />
      <div className="relative z-20 flex flex-col w-full">
        <HistoryTimeline initialMilestones={formattedMilestones} />
      </div>
    </div>
  );
}
