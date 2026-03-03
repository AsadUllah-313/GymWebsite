import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedText from '../components/AnimatedText';

export default function ThePainSection() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [150, -150]);
    const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
    const opacityBG = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

    return (
        <section ref={sectionRef} className="relative w-full py-32 md:py-48 bg-brand-dark flex items-center justify-center overflow-hidden">

            {/* Background Elements - Now with animated breathing effect linked to scroll */}
            <motion.div
                style={{ scale, opacity: opacityBG }}
                className="absolute inset-0 pointer-events-none flex justify-center items-center"
            >
                <div className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-brand-red/10 rounded-full blur-[100px] md:blur-[150px]" />
            </motion.div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24 items-center">

                    {/* Text Content */}
                    <div className="flex-1 space-y-8 text-center md:text-left">

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                            className="text-5xl md:text-6xl font-heading font-black leading-tight text-white mb-6 uppercase"
                        >
                            Comfort is <br />
                            <span className="text-brand-red text-glow">killing you.</span>
                        </motion.h2>

                        {/* Enhanced Description with rich stagger */}
                        <div className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-lg mx-auto md:mx-0">
                            <AnimatedText
                                text="Every time you hit snooze, every time you take the easy way out, you are choosing an average life. The pain of discipline weighs ounces. The pain of regret weighs tons."
                                el="p"
                                className="inline"
                                delay={0.2}
                            />
                        </div>
                    </div>

                    {/* Visual Divider / Decorator */}
                    <motion.div
                        style={{ y: y1 }}
                        className="w-px h-32 md:h-64 bg-gradient-to-b from-transparent via-brand-red to-transparent hidden md:block"
                    />

                    {/* Bold Impact Statement - Staggered Words */}
                    <motion.div
                        style={{ y: y2 }}
                        className="flex-1 flex flex-col items-center md:items-start"
                    >
                        {["PAIN", "BUILDS", "KINGS."].map((word, i) => (
                            <motion.h3
                                key={word}
                                initial={{ opacity: 0, x: 50, rotateX: 45 }}
                                whileInView={{ opacity: 1, x: 0, rotateX: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: i * 0.2, type: "spring" }}
                                className="font-heading text-6xl md:text-8xl lg:text-[140px] font-black leading-[0.85] text-brand-gray/40 text-stroke-white stroke-1 opacity-20 md:opacity-100 uppercase"
                            >
                                {word}
                            </motion.h3>
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
