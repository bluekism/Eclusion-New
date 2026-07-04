import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, Search, Sparkles, Filter, 
  Menu, X, Compass, ExternalLink, HelpCircle 
} from 'lucide-react';
import { Product, PRODUCTS_DATA } from '../data';

interface ShopPageProps {
  onSelectProduct: (product: Product) => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigateHome: () => void;
}

export default function ShopPage({ onSelectProduct, onNavigateAbout, onNavigateContact, onNavigateHome }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Categories list based on screenshot 1
  const categories = ['Home', 'Tote Bag', 'Key Chain', 'Hat', 'Socks', 'Others'];

  // Filter products by category and search query
  const filteredProducts = PRODUCTS_DATA.filter(product => {
    const matchesCategory = selectedCategory === 'Home' || product.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.artist.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Helper to format currency
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num).replace('Rp', 'Rp.');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col lg:flex-row font-sans relative">
      
      {/* MOBILE HEADER (Shown on small screens) */}
      <header className="lg:hidden bg-yellow-pastel/20 backdrop-blur-md border-b border-sky-blue/20 px-6 py-4 flex items-center justify-between z-40 sticky top-0">
        <div className="flex flex-col cursor-pointer hover:opacity-80 transition-opacity" onClick={onNavigateHome}>
          <span className="font-serif font-black text-2xl text-slate-950 tracking-tight">Eclusion</span>
          <span className="text-[10px] font-sans font-medium text-slate-500">Empowering Creativity through Inclusion</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-full bg-white border border-sky-blue/30 shadow-sm cursor-pointer text-slate-950"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* MOBILE DROPDOWN NAVIGATION MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white/95 border-b border-sky-blue/20 absolute top-[68px] left-0 right-0 z-30 p-6 flex flex-col gap-4 shadow-lg"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">Categories</span>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl font-semibold text-sm border text-left transition-all ${
                      selectedCategory === cat 
                        ? 'bg-slate-900 text-white border-slate-900' 
                        : 'bg-slate-50 text-slate-800 border-slate-100 hover:bg-slate-100'
                    }`}
                  >
                    {cat === 'Home' ? '🏠 Home' : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-slate-100 my-2" />

            <div className="flex flex-col gap-2">
              <button 
                onClick={() => {
                  onNavigateAbout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold border border-slate-100 text-slate-900 text-sm"
              >
                🌸 About Us
              </button>
              <button 
                onClick={() => {
                  onNavigateContact();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold border border-slate-100 text-slate-900 text-sm"
              >
                ✉️ Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT SIDEBAR (Shown on large screens) */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-sky-blue/20 flex-col justify-between p-8 min-h-screen sticky top-0 select-none shrink-0">
        
        {/* Brand Header */}
        <div className="flex flex-col">
          <div className="mb-8 cursor-pointer hover:opacity-85 transition-opacity" onClick={onNavigateHome}>
            <h1 className="font-serif font-black text-4xl text-slate-900 tracking-tight leading-none mb-1">
              Eclusion
            </h1>
            <p className="font-sans font-medium text-slate-400 text-xs tracking-wide">
              Empowering Creativity through Inclusion
            </p>
          </div>

          {/* Categories Navigation */}
          <nav className="flex flex-col gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`group relative text-left py-2.5 px-4 rounded-xl text-base font-sans font-semibold transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'bg-yellow-pastel/20 text-slate-900 border border-yellow-pastel/50' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isActive && <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />}
                    <span>{cat}</span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Navigation (About Us & Contact Us) */}
        <div className="flex flex-col gap-2 pt-6 border-t border-slate-100">
          <button 
            onClick={onNavigateAbout}
            className="text-left text-sm font-sans font-bold text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
          >
            About Us
          </button>
          <button 
            onClick={onNavigateContact}
            className="text-left text-sm font-sans font-bold text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
          >
            Contact Us
          </button>
        </div>

      </aside>

      {/* RIGHT CONTENT PANEL */}
      <main className="flex-grow p-6 md:p-12 flex flex-col gap-8 min-h-screen">
        
        {/* Refined Search Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-sky-blue/20 shadow-sm">
          <div>
            <h2 className="font-serif font-black text-2xl md:text-3xl text-slate-900">
              {selectedCategory === 'Home' ? 'Koleksi Karya' : selectedCategory}
            </h2>
            <p className="text-xs font-semibold text-slate-400">
              Menampilkan {filteredProducts.length} kreasi cantik buatan tangan
            </p>
          </div>

          {/* Clean Search bar */}
          <div className="relative max-w-md w-full md:w-72">
            <input 
              type="text"
              placeholder="Cari karya atau nama anak..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-4 font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          </div>
        </div>

        {/* Summer banner - simplified */}
        <div className="bg-amber-50/50 border border-amber-100 p-5 rounded-2xl flex flex-col md:flex-row items-center gap-4 select-none">
          <div className="w-12 h-12 rounded-full bg-yellow-pastel/20 flex items-center justify-center shrink-0">
            <span className="text-2xl">🎨</span>
          </div>
          <div>
            <h3 className="font-sans font-bold text-sm text-slate-800 flex items-center gap-1.5">
              Berdampak Melalui Seni <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Apresiasi langsung mengalir untuk mendukung kemandirian kreatif serta dana pembinaan bagi anak-anak disabilitas berbakat di balik setiap desain.
            </p>
          </div>
        </div>

        {/* PRODUCTS GRID (Simple, premium minimalist rounded look) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => onSelectProduct(product)}
                className="group cursor-pointer flex flex-col"
              >
                {/* Image Container Card */}
                <div className="w-full aspect-square bg-white rounded-2xl p-6 border border-slate-100 shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 relative flex items-center justify-center overflow-hidden">
                  
                  {/* Playful artist tag */}
                  <div className="absolute top-3 left-3 bg-yellow-pastel/20 text-amber-800 border border-yellow-pastel/40 px-3 py-1 rounded-full text-[10px] font-bold">
                    Karya {product.artist.name}
                  </div>

                  {/* Product Image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-4/5 h-4/5 object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Product Name & Short Artist Tag */}
                <span className="mt-3 text-sm font-bold text-slate-800 tracking-wide group-hover:text-amber-600 transition-colors">
                  {product.name}
                </span>

                {/* Price Display */}
                <div className="mt-1 font-mono font-bold text-xs text-slate-400">
                  {formatIDR(product.price)}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state when no products matched search */}
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-dashed border-slate-200">
            <span className="text-5xl mb-3">🏖️</span>
            <h4 className="font-sans font-bold text-lg text-slate-800">Tidak ada karya ditemukan</h4>
            <p className="text-slate-400 text-xs mt-1 max-w-sm">
              Coba gunakan kata kunci lain untuk menemukan keajaiban musim panas!
            </p>
            <button 
              onClick={() => {
                setSelectedCategory('Home');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 bg-yellow-pastel text-slate-900 font-semibold text-xs rounded-full cursor-pointer hover:bg-yellow-400 transition-all"
            >
              Lihat Semua
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
