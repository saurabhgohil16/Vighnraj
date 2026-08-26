'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';

export default function FrontendWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Check if we are currently inside the Sanity Studio route
  const isStudio = pathname.startsWith('/studio');

  // If in the Studio, do not apply the frontend padding or navigation
  if (isStudio) {
    return <main className="w-full h-[100dvh]">{children}</main>;
  }

  // If on the frontend, show global Navbar and apply padding
  return (
    <div className="flex flex-col min-h-[100dvh] bg-transparent">
      <Navbar />
      <main className="flex-1 pt-[64px] overflow-x-hidden pb-12">
        {children}
      </main>
      <Footer />
    </div>
  );
}
