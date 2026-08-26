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
    year: "2015",
    title: "Foundation",
    description: "The Vighnraj Pandal was established by dedicated local community leaders with a vision to unite devotees in grand celebration.",
    aagmanDate: "17 Sept 2015",
    visarganDate: "27 Sept 2015",
    url: "https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f"
  },
  {
    id: "2",
    year: "2018",
    title: "First Maha Aarti",
    description: "The pandal hosted its first large-scale Maha Aarti, attended by thousands of devotees from neighboring communities.",
    aagmanDate: "13 Sept 2018",
    visarganDate: "23 Sept 2018",
    url: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2"
  },
  {
    id: "3",
    year: "2021",
    title: "Digital Darshan",
    description: "Introduced live streaming capabilities to connect with global devotees during unprecedented times, expanding our community.",
    aagmanDate: "10 Sept 2021",
    visarganDate: "20 Sept 2021",
    url: "https://images.unsplash.com/photo-1572949645841-094f3a9c4c94"
  },
  {
    id: "4",
    year: "2025",
    title: "Vighnraj Mahotsav 2025",
    description: "In 2025, Vighnraj Mandal celebrated the Ganpati Mahotsav with unprecedented grandeur. The sacred Aagman on 22nd August was marked by a majestic procession accompanied by traditional Dhol-Tasha, vibrant colors, and immense devotion. Thousands of devotees from across Surat gathered to seek blessings from the mesmerizing eco-friendly idol. The entire festival was filled with divine energy, daily Maha-Aartis, cultural performances, and a profound sense of community unity.",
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
