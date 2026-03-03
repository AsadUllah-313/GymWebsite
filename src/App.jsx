import React, { useState } from 'react';
import { motion } from 'framer-motion';
import LayoutWrapper from './layouts/LayoutWrapper';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import ThePainSection from './sections/ThePainSection';
import TheGrindSection from './sections/TheGrindSection';
import TransformationSection from './sections/TransformationSection';
import BrotherhoodSection from './sections/BrotherhoodSection';
import JoinMovementSection from './sections/JoinMovementSection';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <LayoutWrapper>
          <Navbar />
          <div id="home"><HeroSection /></div>
          <div id="pain"><ThePainSection /></div>
          <div id="grind"><TheGrindSection /></div>
          <div id="transformation"><TransformationSection /></div>
          <div id="cult"><BrotherhoodSection /></div>
          <div id="join"><JoinMovementSection /></div>
          <Footer />

          {/* Mobile Sticky CTA with entrance animation */}
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 100, damping: 20 }}
            className="md:hidden fixed bottom-6 left-0 right-0 z-50 px-4 pointer-events-none flex justify-center"
          >
            <button className="pointer-events-auto bg-brand-red text-white font-heading font-black uppercase text-xl py-4 px-12 rounded-full shadow-[0_10px_30px_rgba(255,30,30,0.5)] active:scale-95 transition-transform w-[90%] tracking-widest box-glow">
              Enter The Grind
            </button>
          </motion.div>
        </LayoutWrapper>
      )}
    </>
  );
}

export default App;
