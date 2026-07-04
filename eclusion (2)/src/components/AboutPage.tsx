import { motion } from 'motion/react';
import { ArrowLeft, Star, Heart, Flame, Sparkles } from 'lucide-react';
import { FOUNDERS, COLLABORATORS } from '../data';

interface AboutPageProps {
  onBackToShop: () => void;
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
}

export default function AboutPage({ onBackToShop, onNavigateHome, onNavigateAbout, onNavigateContact }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans pb-20">
      
      {/* Top action bar */}
      <div className="p-6 md:p-12 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 mb-6 bg-white sm:bg-transparent sm:border-0 rounded-2xl">
        <button
          onClick={onBackToShop}
          className="group cursor-pointer px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-sans font-bold text-sm rounded-full border border-slate-200 shadow-sm flex items-center gap-2 transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Galeri Karya</span>
        </button>

        {/* Eclusion Centered logo */}
        <div className="flex flex-col items-center text-center cursor-pointer hover:opacity-85 transition-opacity" onClick={onNavigateHome}>
          <div className="flex items-center gap-1.5">
            <h1 className="font-serif font-black text-3xl md:text-4xl text-slate-900 tracking-tight">
              Eclusion
            </h1>
            <motion.div
              animate={{ rotate: [0, 30, 0, -30, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
            </motion.div>
          </div>
          <p className="text-[10px] font-sans font-medium text-slate-400 tracking-wide uppercase">
            Empowering Creativity through Inclusion
          </p>
        </div>

        {/* Right side navigation links */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={onNavigateHome}
            className="font-sans font-bold text-slate-500 hover:text-slate-950 text-xs md:text-sm transition-all cursor-pointer"
          >
            Home
          </button>
          <button 
            onClick={onNavigateContact}
            className="font-sans font-bold text-slate-500 hover:text-slate-950 text-xs md:text-sm transition-all cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Main Board */}
      <main className="max-w-5xl mx-auto w-full px-6 flex flex-col gap-12">
        
        {/* OUR VISION & STORY BOARD */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 md:p-12 border border-slate-100 shadow-sm flex flex-col gap-5 relative overflow-hidden"
        >
          <h2 className="font-serif font-black text-2xl md:text-3xl text-slate-900 text-center flex items-center justify-center gap-2">
            🌻 Misi & Cerita Kami <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
          </h2>

          <div className="text-slate-600 font-medium leading-relaxed flex flex-col gap-4 text-xs md:text-sm text-center md:text-left">
            <p>
              <strong className="text-slate-900 text-base">Eclusion</strong> (Inklusi Eksklusif) lahir dari keyakinan terdalam bahwa kreativitas tidak mengenal hambatan fisik ataupun kognitif. Kami percaya setiap anak diberkati dengan imajinasi murni yang mampu menerangi dunia sekitarnya jika diberikan panggung yang setara.
            </p>
            <p>
              Kami berkolaborasi erat dengan anak-anak disabilitas berbakat untuk mengkurasi dan mengadaptasi lukisan tangan orisinal mereka menjadi pola produk fungsional sehari-hari seperti tas jinjing (tote bag), topi, kaos kaki, gantungan kunci, dan banyak lagi. Melalui platform ini, hasil karya mereka dipasarkan secara profesional ke hadapan Anda.
            </p>
            <p>
              Seluruh keuntungan dari penjualan disalurkan kembali dalam bentuk dana pembinaan, pelatihan seni terpadu, dan donasi alat bantu untuk mendukung kemandirian finansial dan ekspresi kreatif mereka di masa depan.
            </p>
          </div>
        </motion.div>

        {/* OUR FOUNDERS */}
        <div className="flex flex-col gap-6">
          <div className="h-px bg-slate-100 w-24 mx-auto" />
          <h3 className="font-serif font-black text-2xl text-slate-900 text-center">
            Our Founders
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {FOUNDERS.map((founder, i) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col items-center text-center hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-24 h-24 rounded-full border border-slate-100 overflow-hidden shadow-inner bg-yellow-50 mb-4">
                  <img 
                    src={founder.avatar} 
                    alt={founder.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-sans font-bold text-base text-slate-900">{founder.name}</h4>
                <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                  {founder.role}
                </p>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  {founder.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* OUR COLLABORATORS */}
        <div className="flex flex-col gap-6">
          <div className="h-px bg-slate-100 w-24 mx-auto" />
          <h3 className="font-serif font-black text-2xl text-slate-900 text-center">
            Our Collaborators
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {COLLABORATORS.map((collab, i) => (
              <motion.div
                key={collab.name + i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 + (i * 0.03) }}
                className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col items-center text-center hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full border border-slate-100 overflow-hidden shadow-inner bg-yellow-50 mb-3">
                  <img 
                    src={collab.avatar} 
                    alt={collab.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-sans font-bold text-xs text-slate-900">{collab.name}</h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-snug">
                  {collab.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
