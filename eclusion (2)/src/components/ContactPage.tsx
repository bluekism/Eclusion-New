import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Star, Send, Sparkles, MessageCircle, 
  Instagram, Globe, PhoneCall 
} from 'lucide-react';

interface ContactPageProps {
  onBackToShop: () => void;
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
}

export default function ContactPage({ onBackToShop, onNavigateHome, onNavigateAbout, onNavigateContact }: ContactPageProps) {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isSent, setIsSent] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1200);
  };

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
              animate={{ rotate: [0, -30, 0, 30, 0] }}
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
            onClick={onNavigateAbout}
            className="font-sans font-bold text-slate-500 hover:text-slate-950 text-xs md:text-sm transition-all cursor-pointer"
          >
            About Us
          </button>
        </div>
      </div>

      {/* Main Board */}
      <main className="max-w-4xl mx-auto w-full px-6 flex flex-col gap-10">
        
        {/* INTERACTIVE NODES FOR CONTACT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-center">
          
          {/* Instagram Link node */}
          <motion.a
            href="https://www.instagram.com/eclusion.id?igsh=MW1sOGd6bXp3cW84ZA=="
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-24 h-24 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:bg-pink-50/50 transition-all">
              <Instagram className="w-10 h-10 text-pink-600 transition-transform duration-300" />
            </div>
            <span className="mt-3 font-sans font-bold text-sm text-slate-700 tracking-wide uppercase">
              Instagram
            </span>
          </motion.a>

          {/* Website Link node */}
          <motion.button
            onClick={onBackToShop}
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-24 h-24 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:bg-blue-50/50 transition-all">
              <Globe className="w-10 h-10 text-blue-600 transition-transform duration-300" />
            </div>
            <span className="mt-3 font-sans font-bold text-sm text-slate-700 tracking-wide uppercase">
              Website
            </span>
          </motion.button>

          {/* Whatsapp Link node */}
          <motion.a
            href="https://wa.me/628123456789"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex flex-col items-center text-center group cursor-pointer"
          >
            <div className="w-24 h-24 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:bg-green-50/50 transition-all">
              <MessageCircle className="w-10 h-10 text-green-600 transition-transform duration-300" />
            </div>
            <span className="mt-3 font-sans font-bold text-sm text-slate-700 tracking-wide uppercase">
              Whatsapp
            </span>
          </motion.a>

        </div>

        {/* FEEDBACK FORM FOR VISITORS */}
        <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm flex flex-col gap-6 max-w-xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📨</span>
            <div>
              <h3 className="font-sans font-bold text-sm text-slate-800">
                Punya pertanyaan atau ingin berkolaborasi?
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Kirim pesan langsung ke tim administrasi Eclusion dan kami akan membalas secepat mungkin.
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!isSent ? (
              <motion.form 
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-slate-500">Nama Lengkap</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Masukkan namamu..."
                      required
                      className="bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-slate-500">Email Aktif</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Masukkan emailmu..."
                      required
                      className="bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500">Pesan / Masukan</label>
                  <textarea 
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tulis pesan atau pertanyaanmu di sini..."
                    required
                    className="bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-yellow-300 resize-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-sans font-bold rounded-xl shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSending ? (
                    <span>Mengirim pesan... 📬</span>
                  ) : (
                    <>
                      <span>Kirim Pesan</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="contact-success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-amber-50/20 border border-dashed border-amber-300 p-8 rounded-xl text-center flex flex-col items-center gap-3"
              >
                <span className="text-4xl animate-bounce">🌊</span>
                <h4 className="font-sans font-bold text-base text-slate-900">
                  Pesan Terkirim dengan Selamat!
                </h4>
                <p className="text-xs text-slate-500 max-w-md">
                  Terima kasih atas pesan dan perhatian hangat Anda untuk anak-anak berkebutuhan khusus di Eclusion. Kami akan membalas melalui email secepatnya! ☀️
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="px-5 py-2 bg-yellow-pastel text-slate-900 font-bold text-xs rounded-full cursor-pointer hover:bg-yellow-400 transition-all"
                >
                  Kirim Pesan Baru
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>
    </div>
  );
}
