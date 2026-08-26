import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Darshan | Vighnraj Pandal",
  description: "Join the daily live Darshan and check out our event schedule & Aarti timings.",
};

export default function DarshanPage() {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 pb-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-orange-100 to-neutral-50 py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mb-4">
            Daily Live Darshan
          </h1>
          <p className="text-lg text-neutral-600">
            Experience the divine presence from anywhere in the world.
          </p>
        </div>
      </section>

      {/* Video Embed Section */}
      <section className="px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white p-4 rounded-2xl shadow-xl border border-orange-100">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/live_stream?channel=YOUR_CHANNEL_ID"
              title="YouTube Live Darshan"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="text-sm font-medium text-neutral-700">Live Now</span>
            </div>
            <p className="text-sm text-neutral-500">Stream provided by Vighnraj Mandal</p>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-orange-600 mb-2">Event Schedule & Aarti Timings</h2>
            <div className="h-1 w-24 bg-yellow-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Daily Aarti */}
            <div className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-orange-500">
              <h3 className="text-xl font-bold text-neutral-800 mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Daily Aarti Timings
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-neutral-100 pb-2">
                  <span className="text-neutral-600">Kakad Aarti (Morning)</span>
                  <span className="font-semibold text-orange-700">07:00 AM</span>
                </li>
                <li className="flex justify-between items-center border-b border-neutral-100 pb-2">
                  <span className="text-neutral-600">Madhyanha Aarti (Afternoon)</span>
                  <span className="font-semibold text-orange-700">01:00 PM</span>
                </li>
                <li className="flex justify-between items-center border-b border-neutral-100 pb-2">
                  <span className="text-neutral-600">Sandhya Aarti (Evening)</span>
                  <span className="font-semibold text-orange-700">07:30 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2">
                  <span className="text-neutral-600">Shej Aarti (Night)</span>
                  <span className="font-semibold text-orange-700">10:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Special Events */}
            <div className="bg-white rounded-2xl shadow-md p-6 border-t-4 border-yellow-500">
              <h3 className="text-xl font-bold text-neutral-800 mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Upcoming Special Events
              </h3>
              <ul className="space-y-4">
                <li className="flex flex-col border-b border-neutral-100 pb-2">
                  <span className="text-sm text-yellow-600 font-medium">Day 1 • Ganesh Chaturthi</span>
                  <span className="text-neutral-800 font-semibold mt-1">Pran Pratishtha & Maha Aarti</span>
                  <span className="text-sm text-neutral-500">10:30 AM onwards</span>
                </li>
                <li className="flex flex-col border-b border-neutral-100 pb-2">
                  <span className="text-sm text-yellow-600 font-medium">Day 5 • Panchami</span>
                  <span className="text-neutral-800 font-semibold mt-1">Special Chhappan Bhog</span>
                  <span className="text-sm text-neutral-500">12:30 PM - 2:00 PM</span>
                </li>
                <li className="flex flex-col pb-2">
                  <span className="text-sm text-yellow-600 font-medium">Day 11 • Anant Chaturdashi</span>
                  <span className="text-neutral-800 font-semibold mt-1">Maha Visarjan Miravnuk</span>
                  <span className="text-sm text-neutral-500">04:00 PM onwards</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
