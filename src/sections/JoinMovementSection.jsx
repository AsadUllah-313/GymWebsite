import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

export default function JoinMovementSection() {
    return (
        <section className="relative w-full min-h-[80vh] bg-black flex items-center justify-center py-24 overflow-hidden">
            {/* Background gradient effect */}
            <div className="absolute inset-0 z-0">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80wv] md:w-[60vw] h-[50vh] bg-brand-red/20 rounded-t-full blur-[100px] pointer-events-none" />
            </div>

            <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center">

                {/* Scarcity / Elite Trigger */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-block border border-brand-red/30 bg-brand-red/5 px-4 py-2 text-xs md:text-sm font-bold tracking-widest text-brand-red uppercase mb-12 shadow-[0_0_15px_rgba(255,30,30,0.15)] rounded-sm"
                >
                    Limited spots. Serious athletes only.
                </motion.div>

                {/* Impact Copy */}
                <motion.h2
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-5xl md:text-8xl lg:text-[110px] font-heading font-black text-white uppercase leading-[0.85] tracking-tighter mb-8 text-glow"
                >
                    This Is Not <br /> For Everyone.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-white/60 text-lg md:text-xl font-light mb-16 max-w-xl mx-auto"
                >
                    If you want easy, go somewhere else. If you want to build a legacy, step into the fire.
                </motion.p>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                >
                    <Button variant="primary" className="px-12 py-6 text-2xl group relative overflow-visible shadow-[0_0_40px_rgba(255,30,30,0.4)] hover:shadow-[0_0_60px_rgba(255,30,30,0.6)]">
                        Enter The Grind

                        {/* Ambient pulsing glow behind the button */}
                        <span className="absolute inset-0 bg-brand-red blur-xl rounded-lg -z-10 opacity-50 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
                    </Button>
                </motion.div>

            </div>
        </section>
    );
}
