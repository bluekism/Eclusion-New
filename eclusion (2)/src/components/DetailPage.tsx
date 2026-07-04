import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Send, ArrowLeft, ArrowRight, Sparkles, 
  MessageSquareHeart, Smile, Globe, HelpCircle, ExternalLink
} from 'lucide-react';
import { Product } from '../data';

interface DetailPageProps {
  product: Product;
  onBackToShop: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigateHome: () => void;
}

export default function DetailPage({ product, onBackToShop, onNavigateAbout, onNavigateContact, onNavigateHome }: DetailPageProps) {
  const [supportMessage, setSupportMessage] = useState<string>('');
  const [selectedSticker, setSelectedSticker] = useState<string>('❤️');
  const [isLetterSent, setIsLetterSent] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Sticker list for the support message
  const stickers = ['❤️', '🌟', '🎨', '☀️', '🌸', '🐳', '🍀', '🌈'];

  const handleSendLetter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;

    setIsLoading(true);
    // Simulate sending of the letter with a beautiful timeout
    setTimeout(() => {
      setIsLoading(false);
      setIsLetterSent(true);
      setSupportMessage('');
    }, 1200);
  };

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num).replace('Rp', 'Rp.');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      
      {/* TOP HEADER */}
      <header className="bg-white border-b border-sky-blue/20 px-6 md:px-12 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-30 shadow-sm">
        <div className="flex flex-col cursor-pointer hover:opacity-85 transition-opacity" onClick={onNavigateHome}>
          <span className="font-serif font-black text-2xl text-slate-900 tracking-tight">Eclusion</span>
          <span className="text-[10px] font-sans font-medium text-slate-400">Empowering Creativity through Inclusion</span>
        </div>
        
        {/* Navigation links */}
        <nav className="flex items-center gap-6">
          <button 
            onClick={onNavigateHome}
            className="font-sans font-bold text-slate-500 hover:text-slate-950 text-sm transition-all cursor-pointer"
          >
            Home
          </button>
          <button 
            onClick={onNavigateAbout}
            className="font-sans font-bold text-slate-500 hover:text-slate-950 text-sm transition-all cursor-pointer"
          >
            About Us
          </button>
          <button 
            onClick={onNavigateContact}
            className="font-sans font-bold text-slate-500 hover:text-slate-950 text-sm transition-all cursor-pointer"
          >
            Contact Us
          </button>
        </nav>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-grow max-w-7xl mx-auto w-full p-6 md:p-12 flex flex-col gap-8">
        
        {/* BACK TO SHOP BUTTON ON THE CANVAS */}
        <div className="flex">
          <button
            onClick={onBackToShop}
            className="group cursor-pointer px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-sans font-bold text-sm rounded-full border border-slate-200 shadow-sm flex items-center gap-2 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Kembali ke Galeri</span>
          </button>
        </div>

        {/* TWO-COLUMN DETAIL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: Product Image & Artist Spotlight Block */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Product Image on Slate/Dark Background */}
            <div className="w-full aspect-square bg-[#1e293b] rounded-2xl p-8 border border-slate-800 shadow-sm flex items-center justify-center relative overflow-hidden group">
              <div className="absolute top-3 right-3 bg-yellow-pastel/20 text-amber-300 px-3 py-1 rounded-full font-sans font-bold text-xs border border-yellow-pastel/30">
                {product.category}
              </div>
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-4/5 h-4/5 object-contain drop-shadow-2xl group-hover:scale-105 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Artist Spotlight Block */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex gap-4 relative overflow-hidden">
              
              {/* Vertical Artist Banner Label */}
              <div className="flex justify-center items-center font-serif font-black text-lg text-slate-400 uppercase tracking-widest select-none pt-2 pb-2 [writing-mode:vertical-lr] border-r border-slate-100 pr-4 shrink-0">
                Artist
              </div>

              {/* Bio details */}
              <div className="flex-grow flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full border border-slate-100 overflow-hidden shadow-inner shrink-0 bg-yellow-50">
                    <img 
                      src={product.artist.avatar} 
                      alt={product.artist.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif font-black text-xl text-slate-900">{product.artist.name}</h4>
                    <p className="text-[10px] font-sans font-bold text-amber-800 bg-yellow-pastel/20 px-2.5 py-0.5 rounded-full inline-block">
                      Umur {product.artist.age} Tahun
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed italic bg-amber-50/50 p-3 rounded-xl">
                  "{product.artist.bio}"
                </p>

                <div className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-bold text-slate-800">Cerita Karya: </span>
                  {product.artist.story}
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Product Title, Description, Buy Button, Support Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Product description panel */}
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm flex flex-col gap-5">
              <div>
                <h3 className="font-serif font-black text-3xl text-slate-900 tracking-tight mb-2">
                  {product.name}
                </h3>
                
                {/* Price tag */}
                <div className="inline-block bg-yellow-pastel/20 text-amber-900 border border-yellow-pastel/40 px-4 py-2 rounded-xl font-mono font-bold text-lg">
                  {formatIDR(product.price)}
                </div>
              </div>

              <div className="h-px bg-slate-100" />

              <div>
                <h4 className="font-sans font-bold text-sm text-slate-900 mb-1.5">Tentang Kreasi Ini:</h4>
                <p className="text-slate-600 leading-relaxed font-medium text-xs md:text-sm">
                  {product.description}
                </p>
              </div>

              {/* Big Buy Now Button leading to Instagram */}
              <motion.a
                href="https://www.instagram.com/eclusion.id?igsh=MW1sOGd6bXp3cW84ZA=="
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-emerald-600 text-white font-sans font-bold text-lg rounded-xl shadow-md flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors cursor-pointer text-center"
              >
                <span>Beli Sekarang</span>
                <ExternalLink className="w-5 h-5" />
              </motion.a>

              <p className="text-[10px] text-slate-400 font-mono text-center">
                Mengeklik tombol di atas akan membawa Anda langsung ke DM Instagram @eclusion.id untuk pemesanan cepat! 🏖️
              </p>
            </div>

            {/* INTERACTIVE ENCOURAGEMENT MAILBOX FOR CHILD ARTISTS */}
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm flex flex-col gap-5">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500 shrink-0">
                  <MessageSquareHeart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-800 flex items-center gap-1.5">
                    Kirim Surat Semangat untuk {product.artist.name}! <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  </h4>
                  <p className="text-xs text-slate-400">
                    Beri tahu {product.artist.name} betapa indahnya karya ini bagi Anda!
                  </p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!isLetterSent ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSendLetter}
                    className="flex flex-col gap-4"
                  >
                    {/* Sticker Selector */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold text-slate-500">Pilih Stiker Pendukung:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {stickers.map((st) => (
                          <button
                            type="button"
                            key={st}
                            onClick={() => setSelectedSticker(st)}
                            className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center border transition-all cursor-pointer ${
                              selectedSticker === st 
                                ? 'bg-yellow-pastel/30 border-amber-500/50 scale-105' 
                                : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Support message textarea */}
                    <div className="relative">
                      <textarea
                        rows={3}
                        value={supportMessage}
                        onChange={(e) => setSupportMessage(e.target.value)}
                        placeholder={`Tulis ucapan penyemangat, "Karyamu sangat bagus, Ayu!"...`}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-yellow-300 resize-none"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="self-end px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold text-xs shadow-sm flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {isLoading ? (
                        <span>Mengirim Surat... 📬</span>
                      ) : (
                        <>
                          <span>Kirim Surat Angin 🚀</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-amber-50/20 border border-dashed border-amber-300 p-6 rounded-xl text-center flex flex-col items-center gap-2"
                  >
                    <span className="text-4xl animate-bounce">💌</span>
                    <h5 className="font-sans font-bold text-sm text-slate-900">
                      Surat Berhasil Dikirimkan!
                    </h5>
                    <p className="text-xs text-slate-500 max-w-md leading-relaxed">
                      "Terima kasih banyak! Surat hangatmu bersama stiker <span className="text-lg">{selectedSticker}</span> telah terbang ke kotak masuk kami dan akan segera disampaikan langsung ke <span className="font-bold">{product.artist.name}</span>!"
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsLetterSent(false)}
                      className="mt-2 px-3.5 py-1.5 bg-yellow-pastel text-slate-900 rounded-full font-bold text-[10px] cursor-pointer transition-all hover:bg-yellow-400"
                    >
                      Kirim Surat Lain
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}
