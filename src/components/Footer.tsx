export default function Footer() {
  return (
    <footer className="bg-black/20 pb-4 pt-8 text-center mt-auto border-t border-white/5">
      <p className="text-[#fdfbf6]/70 text-sm">© {new Date().getFullYear()} Vighnraj Group.</p>
      <p className="text-[#fdfbf6]/50 text-sm mt-2">
        Designed & Developed with devotion by <span className="text-[#ffcc00] font-medium">Saurabh Gohil</span>
      </p>
    </footer>
  );
}
