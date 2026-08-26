# Project Context: Vighnraj Mandal Event Portal

## 1. Project Overview
*   **Name:** Vighnraj Mandal Event Portal
*   **Purpose:** A premium, mobile-first festival event and memory-sharing platform for Ganesh Utsav.
*   **Key Event:** Aagman scheduled for September 11, 2026, at 7:00 PM.

## 2. Tech Stack
*   **Framework:** Next.js (App Router), React
*   **Styling:** Tailwind CSS
*   **Animations:** Framer Motion (for smooth UI, dropdowns, and swipeable lightboxes)
*   **Media Management:** Cloudinary (fetching from nested folders, generating thumbnails, serving optimized `f_auto,q_auto` media).

## 3. Theme & UI Architecture
*   **Theme Name:** Cinematic Devotion
*   **Global Background:** Solid Deep Maroon (`bg-[#3b0918]`).
*   **Styling Concept:** Premium Cinematic Solid Colors. High contrast between Deep Maroon backgrounds and Light Cream (`bg-[#fdfbf6]`) cards/sections. Minimal glassmorphism; mostly solid colors with subtle gold borders (`border-[#ffcc00]/20`).
*   **Text Colors:** Light Cream (`text-[#fdfbf6]`) for dark backgrounds, dark maroon (`text-[#3b0918]`) for cream backgrounds, and gold (`text-[#ffcc00]`) for highlights and active states.

## 4. Core Features & Pages

### Global Navigation (`Navbar.tsx`)
*   **Desktop:** Logo left, centered links (`Home`, `Gallery`, `History`, `Schedule`, `Contact`), Language Selector, and 'Get Help' button.
*   **Mobile:** Logo left, Language Selector, and Hamburger menu on the right.
*   **Design:** Sticky top bar with solid dark maroon background and gold hover accents. Bottom navigation has been completely removed.

### Home Page (`page.tsx`)
*   **Mobile-First Hero:** A responsive, floating cinematic video container (rounded-3xl, centered with padding on all sides to prevent harsh cropping).
*   **Countdown Timer:** Real-time glassmorphism boxes (Days, Hours, Mins, Secs) counting down to Sept 11, 2026, 7:00 PM.
*   **Quick Links:** 2-column grid cards below the hero for 'Live Darshan' and 'Gallery' featuring Light Cream solid backgrounds and dark text.

### Gallery Page (`Gallery.tsx` & `cloudinaryFetch.ts`)
*   **Media Fetching:** Robust parsing logic extracts categories (e.g., 'Aagman', 'Sthapana') from nested Cloudinary paths (e.g., `vighnraj/2025/Aagman`).
*   **Filters:** Integrated directly below the global navbar using sleek Framer Motion dropdowns for 'Media Type' (All/Photos/Videos) and 'Year' (e.g., 2025, 2026).
*   **Performance Grid:** The masonry grid NEVER renders `<video>` tags. It strictly renders `.jpg` auto-generated thumbnails from Cloudinary with a play icon overlay to prevent browser crashes.
*   **Swipeable Lightbox:** Framer Motion fullscreen viewer. Uses `crossOrigin='anonymous'` and `touchAction: 'pan-y'` to ensure smooth horizontal swiping across videos without Chrome SSL errors or sticky native-player conflicts.
