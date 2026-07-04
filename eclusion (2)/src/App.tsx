import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import ShopPage from './components/ShopPage';
import DetailPage from './components/DetailPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import { Product } from './data';

type ScreenType = 'landing' | 'shop' | 'detail' | 'about' | 'contact';

export default function App() {
  const [screen, setScreen] = useState<ScreenType>('landing');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [prevScreen, setPrevScreen] = useState<ScreenType>('landing');

  const navigateTo = (newScreen: ScreenType) => {
    setPrevScreen(screen);
    setScreen(newScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartShopping = () => {
    navigateTo('shop');
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    navigateTo('detail');
  };

  const handleBackToShop = () => {
    navigateTo('shop');
  };

  // Screen transition variants
  const pageVariants = {
    initial: {
      opacity: 0,
      scale: 0.98,
      y: 10
    },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 1, 0.5, 1]
      }
    },
    exit: {
      opacity: 0,
      scale: 0.98,
      y: -10,
      transition: {
        duration: 0.3,
        ease: 'easeIn'
      }
    }
  };

  return (
    <div className="min-h-screen bg-sky-blue select-none">
      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <motion.div 
            key="landing" 
            variants={pageVariants}
            initial="initial" 
            animate="animate" 
            exit="exit"
          >
            <LandingPage 
              onStartShopping={handleStartShopping} 
              onNavigateAbout={() => navigateTo('about')}
              onNavigateContact={() => navigateTo('contact')}
            />
          </motion.div>
        )}

        {screen === 'shop' && (
          <motion.div 
            key="shop" 
            variants={pageVariants}
            initial="initial" 
            animate="animate" 
            exit="exit"
          >
            <ShopPage 
              onSelectProduct={handleSelectProduct}
              onNavigateAbout={() => navigateTo('about')}
              onNavigateContact={() => navigateTo('contact')}
              onNavigateHome={() => navigateTo('landing')}
            />
          </motion.div>
        )}

        {screen === 'detail' && selectedProduct && (
          <motion.div 
            key="detail" 
            variants={pageVariants}
            initial="initial" 
            animate="animate" 
            exit="exit"
          >
            <DetailPage 
              product={selectedProduct}
              onBackToShop={handleBackToShop}
              onNavigateAbout={() => navigateTo('about')}
              onNavigateContact={() => navigateTo('contact')}
              onNavigateHome={() => navigateTo('landing')}
            />
          </motion.div>
        )}

        {screen === 'about' && (
          <motion.div 
            key="about" 
            variants={pageVariants}
            initial="initial" 
            animate="animate" 
            exit="exit"
          >
            <AboutPage 
              onBackToShop={handleBackToShop} 
              onNavigateHome={() => navigateTo('landing')}
              onNavigateAbout={() => navigateTo('about')}
              onNavigateContact={() => navigateTo('contact')}
            />
          </motion.div>
        )}

        {screen === 'contact' && (
          <motion.div 
            key="contact" 
            variants={pageVariants}
            initial="initial" 
            animate="animate" 
            exit="exit"
          >
            <ContactPage 
              onBackToShop={handleBackToShop} 
              onNavigateHome={() => navigateTo('landing')}
              onNavigateAbout={() => navigateTo('about')}
              onNavigateContact={() => navigateTo('contact')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
