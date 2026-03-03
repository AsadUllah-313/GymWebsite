import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from '../components/Button';
import AnimatedText from '../components/AnimatedText';

export default function HeroSection() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], [0, 300]);
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background with slow zoom */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{ y }}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: "easeOut", repeat: Infinity, repeatType: "reverse" }}
            >
                <div className="absolute inset-0 bg-brand-dark/70 blur-sm z-10" />
                <img
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
                    alt="Gym Hero"
                    className="w-full h-full object-cover object-center mix-blend-luminosity opacity-40 grayscale"
                />
                {/* Subtle radial gradient to focus on center */}
                <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(15,15,15,0.8)_100%)]" />
            </motion.div>

            {/* Content */}
            <motion.div
                className="relative z-20 container mx-auto px-4 flex flex-col items-center text-center mt-20"
                style={{ opacity }}
            >
                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="text-brand-red font-bold tracking-[0.2em] uppercase text-sm md:text-md lg:text-lg mb-6 drop-shadow-[0_0_15px_rgba(255,30,30,0.5)]"
                >
                    Weakness is a choice.
                </motion.p>

                {/* Headline Word-by-Word */}
                <AnimatedText
                    text="YOU ARE NOT WEAK."
                    el="h1"
                    className="font-heading text-6xl md:text-8xl lg:text-[120px] font-black leading-[0.85] tracking-tighter mb-2 text-white drop-shadow-2xl"
                    delay={1}
                />
                <AnimatedText
                    text="YOU ARE UNDISCIPLINED."
                    el="h1"
                    className="font-heading text-5xl md:text-7xl lg:text-[100px] font-black leading-[0.85] tracking-tight mb-10 text-brand-gray/80 text-stroke-white stroke-2"
                    delay={1.5}
                    once={false}
                />

                {/* Lower Subtext */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.2, duration: 1 }}
                    className="text-white/70 max-w-2xl mx-auto text-lg md:text-xl font-light mb-12"
                >
                    The body you want is built in the hours you don't show.
                </motion.p>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.5, duration: 0.6 }}
                >
                    <Button variant="primary" className="px-10 py-6 text-xl">
                        Start The War
                    </Button>
                </motion.div>
            </motion.div>
        </section>
    );
}
