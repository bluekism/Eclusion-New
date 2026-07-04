import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
// @ts-ignore
import skyHillsBackdrop from '../assets/images/ultra_clear_sky_hills_bg_1783146268360.jpg';
// @ts-ignore
import imgArtistAvatar from '../assets/images/child_artist_avatar_1783140260726.jpg';
// @ts-ignore
import imgToteGreen from '../assets/images/tote_bag_green_checkered_1783140188726.jpg';

interface LandingPageProps {
  onStartShopping: () => void;
  onNavigateAbout?: () => void;
  onNavigateContact?: () => void;
}

export default function LandingPage({ onStartShopping, onNavigateAbout, onNavigateContact }: LandingPageProps) {
  return (
    <div 
      className="relative min-h-screen bg-cover bg-center overflow-x-hidden flex flex-col justify-between font-sans select-none pb-8 md:pb-12"
      style={{ backgroundImage: `url(${skyHillsBackdrop})` }}
    >
      
      {/* 1. HEADER BAR (Fully matches the "misso" styling bar in the image, keeping original content) */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 z-30">
        <div className="bg-white/85 backdrop-blur-md rounded-full px-6 py-3 flex items-center justify-between border border-white/40 shadow-sm">
          
          {/* Logo matching the elegant brand layout of the other pages */}
          <div onClick={onStartShopping} className="flex flex-col cursor-pointer hover:opacity-85 transition-all">
            <span className="font-serif font-black text-lg text-slate-900 tracking-tight leading-none">Eclusion</span>
            <span className="text-[8px] font-sans font-medium text-slate-400 tracking-tight mt-0.5 hidden sm:inline-block">Empowering Inclusion</span>
          </div>

          {/* Navigation Links matching the header style but with original content */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-slate-600 tracking-normal">
            <button onClick={onStartShopping} className="hover:text-slate-900 transition-colors">Koleksi Karya</button>
            <button onClick={onNavigateAbout} className="hover:text-slate-900 transition-colors">Misi Kami</button>
            <button onClick={onNavigateContact} className="hover:text-slate-900 transition-colors">Kontak</button>
          </nav>

          {/* Toggle pill matching "Private | Team" toggle but with original content */}
          <div className="flex bg-white rounded-full p-1 border border-slate-100 shadow-sm">
            <button 
              onClick={onStartShopping}
              className="px-4 py-1.5 rounded-full text-xs font-semibold text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
            >
              Personal
            </button>
            <button 
              onClick={onStartShopping}
              className="bg-slate-950 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm hover:bg-slate-900 transition-all cursor-pointer"
            >
              Inklusi
            </button>
          </div>

        </div>
      </header>

      {/* 2. MAIN BENTO HERO SECTION */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 pb-12 z-20">
        
        {/* LEFT COLUMN: Floating Bento-style Cards */}
        <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
          
          {/* Top Bento Card: Today's Agenda (Featured artwork & original content but matching layout) */}
          <motion.div 
            initial={{ opacity: 0, x: -30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-white/75 backdrop-blur-md rounded-[2.5rem] p-6 border border-white/50 shadow-[0_20px_40px_rgba(15,23,42,0.06)] relative overflow-hidden"
          >
            {/* Filter and Today's Agenda header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-1 bg-white/80 border border-slate-200/50 px-3 py-1.5 rounded-full cursor-pointer hover:bg-white transition-colors shadow-sm">
                <span className="text-[9px] text-slate-400">▼</span>
                <span className="text-[11px] font-bold text-slate-600">Filter</span>
              </div>
              <span className="text-xs font-bold text-slate-800 tracking-wide">Karya Pilihan</span>
              <div className="w-6" /> {/* spacer */}
            </div>

            {/* Team profiles */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex -space-x-1.5">
                <img src={imgArtistAvatar} alt="Ayu" className="w-6 h-6 rounded-full border border-white object-cover shadow-sm" />
                <div className="w-6 h-6 rounded-full border border-white bg-amber-200 text-[10px] font-bold flex items-center justify-center text-amber-800 uppercase shadow-sm">A</div>
              </div>
              <span className="text-[11px] text-slate-500 font-medium">Ayu & Tim Kreatif</span>
            </div>

            {/* Yellow nested card */}
            <div className="bg-[#fefce8] rounded-[2rem] p-5 border border-yellow-200/60 relative mb-4 shadow-sm">
              <div className="flex items-center gap-1 bg-slate-900/5 w-fit px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-800 mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                🎨 Ayu, 12 Tahun
              </div>
              <h4 className="font-sans font-extrabold text-slate-900 text-sm leading-snug">
                Tote Bag Kotak Hijau
              </h4>
              <p className="text-[10px] text-slate-500 font-medium mt-1">Dibuat dengan krayon lembut penuh cerita mimpi</p>
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex -space-x-1.5">
                  <div className="w-5 h-5 rounded-full bg-slate-900/10 text-[8px] font-bold flex items-center justify-center border border-white">A</div>
                  <div className="w-5 h-5 rounded-full bg-slate-900/15 text-[8px] font-bold flex items-center justify-center border border-white">K</div>
                </div>
                <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-100">Baru</span>
              </div>
            </div>

            {/* Bottom label */}
            <p className="text-xs font-bold text-slate-700 text-center px-2 leading-snug mb-4">
              Apresiasi nyata bagi seniman cilik difabel hebat
            </p>

            {/* Green button */}
            <button 
              onClick={onStartShopping}
              className="w-full py-2.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-full text-xs font-bold transition-all flex items-center justify-center cursor-pointer shadow-sm hover:shadow-md"
            >
              Lihat Detail Karya
            </button>
          </motion.div>

          {/* Bottom Bento Card: Artist highlight */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/75 backdrop-blur-md rounded-[2.5rem] p-5 border border-white/50 shadow-[0_20px_40px_rgba(15,23,42,0.05)] flex flex-col justify-between h-56 relative overflow-hidden"
          >
            {/* Top Row: Empati +100% and Arrow button */}
            <div className="flex items-start justify-between w-full">
              <div>
                <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">Semangat Inklusi</span>
                <div className="text-xl font-extrabold text-slate-900 mt-0.5">+100% Empati</div>
              </div>
              
              <button 
                onClick={onStartShopping}
                className="w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-500 text-slate-900 flex items-center justify-center cursor-pointer shadow-sm hover:shadow transition-all"
              >
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Center artist avatar/picture - Styled exactly like the photo */}
            <div className="absolute bottom-0 left-0 right-0 h-36 flex flex-col items-center justify-end">
              <img 
                src={imgArtistAvatar} 
                alt="Artist" 
                className="w-24 h-24 object-cover rounded-full border-4 border-white shadow-md relative z-10"
              />
              
              {/* Black capsule bar overlaying the image */}
              <div className="absolute bottom-3 bg-slate-950/90 text-white px-4 py-1.5 rounded-full text-[10px] font-bold shadow-md flex items-center gap-1.5 z-20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Seni Tanpa Batas 🏖️
              </div>
            </div>
          </motion.div>

        </div>

        {/* CENTER COLUMN: Bold Serif Headline & CTA */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 order-1 lg:order-2 py-8 lg:py-0 px-4 md:px-12 lg:px-4">
          
          {/* Main Title Styled beautifully with icons mixed inside matching the elegant high-contrast layout of the photo */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif font-normal text-5xl md:text-6xl lg:text-[4.4rem] text-slate-950 tracking-normal leading-[1.08] select-none"
          >
            Empowering creativity to <br />
            shine through inclusion
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-slate-600 font-medium text-sm md:text-base max-w-md leading-relaxed"
          >
            Apresiasi nyata bagi seniman cilik berkebutuhan khusus. Temukan karya seni indah bernilai tinggi yang siap menghiasi keseharian Anda.
          </motion.p>

          {/* Elegant CTA Arrow Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center lg:items-start gap-4 w-full justify-center lg:justify-start"
          >
            <motion.button
              id="shop-now-cta"
              onClick={onStartShopping}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group cursor-pointer pl-6 pr-1.5 py-1.5 bg-slate-950 hover:bg-slate-900 text-white rounded-full font-sans font-bold text-sm shadow-md flex items-center justify-between gap-4 transition-all duration-300"
            >
              <span>Mulai Belanja</span>
              <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-4 h-4 stroke-[3]" />
              </div>
            </motion.button>

            <button 
              onClick={onNavigateAbout}
              className="text-slate-500 hover:text-slate-900 font-semibold text-xs tracking-wider transition-all py-1.5 hover:underline"
            >
              Pelajari Misi Kami
            </button>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Interactive Task List / Daily Agenda */}
        <div className="lg:col-span-3 flex flex-col gap-6 order-3">
          
          <motion.div 
            initial={{ opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/75 backdrop-blur-md rounded-[2.5rem] p-6 border border-white/50 shadow-[0_20px_40px_rgba(15,23,42,0.06)] relative"
          >
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-800">Agenda Seni Kami</span>
              <div className="flex gap-1.5">
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {/* Task 1 */}
              <div className="flex items-center justify-between p-1 hover:bg-slate-50/50 rounded-2xl transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-rose-100 overflow-hidden shrink-0 border border-white shadow-sm">
                    <img src={imgArtistAvatar} alt="Ayu" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h5 className="font-sans font-bold text-slate-800 text-[11px]">Rilis Koleksi Totebag</h5>
                    <p className="text-[10px] text-slate-400 mt-0.5">Karya istimewa Ayu & teman</p>
                  </div>
                </div>
                <div className="text-[10px] font-bold text-slate-500 bg-white border border-slate-100 px-2 py-1 rounded-full shadow-sm">
                  14:00
                </div>
              </div>

              {/* Task 2 */}
              <div className="flex items-center justify-between p-1 hover:bg-slate-50/50 rounded-2xl transition-all relative">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-100 overflow-hidden shrink-0 flex items-center justify-center text-amber-700 font-bold text-xs border border-white shadow-sm">
                    L
                  </div>
                  <div>
                    <h5 className="font-sans font-bold text-slate-800 text-[11px]">Kirim Surat Semangat</h5>
                    <p className="text-[10px] text-slate-400 mt-0.5">Tulis ucapan apresiasi terbaikmu</p>
                  </div>
                </div>
                
                <div className="relative">
                  <button 
                    onClick={onStartShopping}
                    className="text-[10px] font-bold text-white bg-emerald-500 hover:bg-emerald-600 px-3 py-1.5 rounded-full shadow-sm cursor-pointer transition-all active:scale-95"
                  >
                    Kirim
                  </button>

                  {/* Elegant Floating Mouse Cursor (Exactly mimicking the playful mockup detail from the photo!) */}
                  <div className="absolute -bottom-1 -right-2 pointer-events-none transform rotate-[-15deg] drop-shadow-md animate-bounce">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.5 3V21L10.5 15H19.5L4.5 3Z" fill="white" stroke="black" strokeWidth="2.5" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>

        </div>

      </main>

      {/* 3. FOOTER SIGNATURE */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-auto z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-900/10 text-xs font-mono text-slate-500">
          <p>Eclusion.id &bull; Celebrating Inclusion &bull; © 2026</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">Made by Kids with Love</span>
            <span>&bull;</span>
            <span>Seni Tanpa Batas 🏖️</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
