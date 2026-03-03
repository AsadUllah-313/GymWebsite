import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 800); // Wait a bit at 100% before finishing
                    return 100;
                }
                return prev + Math.floor(Math.random() * 15) + 5;
            });
        }, 150);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: "-100%" }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-dark text-brand-light font-heading"
            >
                <div className="text-[120px] md:text-[200px] font-black leading-none text-brand-red text-glow">
                    {progress}
                    <span className="text-[40px] md:text-[60px]">%</span>
                </div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 text-xl tracking-[0.2em] uppercase text-white/50"
                >
                    Prepare for the grind
                </motion.div>

                {/* Progress bar line */}
                <div className="absolute bottom-0 left-0 h-1 bg-brand-red w-full origin-left box-glow" style={{ transform: `scaleX(${progress / 100})`, transition: 'transform 0.2s ease-out' }}></div>
            </motion.div>
        </AnimatePresence>
    );
}
