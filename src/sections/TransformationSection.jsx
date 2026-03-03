import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion';

export default function TransformationSection() {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax effects
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

    // Dynamic Scroll-Based Clip Path!
    // At 40% of the section scroll, the evolution starts. At 60% it's fully evolved.
    // We transition the clip value from 100 to 20.
    const clipVal = useTransform(scrollYProgress, [0.4, 0.65], [100, 20]);
    const dynamicClipPath = useMotionTemplate`polygon(${clipVal}% 0, 100% 0, 100% 100%, ${clipVal}% 100%)`;

    return (
        <section
            ref={containerRef}
            className="relative min-h-[120vh] bg-brand-dark flex flex-col items-center justify-center overflow-hidden py-32"
        >
            {/* Parallax Background */}
            <motion.div
                style={{ y: bgY }}
                className="absolute inset-0 z-0 opacity-20"
            >
                <img
                    src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"
                    alt="Gym background"
                    className="w-full h-[150%] object-cover object-top grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark" />
            </motion.div>

            <div className="container relative z-10 mx-auto px-4 w-full h-full flex flex-col justify-center items-center">

                {/* Animated Heading */}
                <motion.div
                    style={{ y: textY }}
                    className="text-center mb-16 md:mb-24 z-20 mix-blend-difference"
                >
                    <h2 className="text-5xl md:text-8xl lg:text-[140px] font-heading font-black text-white uppercase leading-none tracking-tighter">
                        Evolve <br /> <span className="text-transparent text-stroke-white stroke-2">Or Die.</span>
                    </h2>
                </motion.div>

                {/* Visual Split Transformation Concept */}
                <div className="relative w-full max-w-6xl aspect-[3/4] md:aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-black/80 ring-1 ring-white/10 group">

                    {/* "Before" Side - Dark, Grungy */}
                    <div className="absolute inset-0 bg-black/80 flex items-center justify-start p-6 md:p-16">
                        <div className="max-w-[200px] md:max-w-md">
                            <motion.span
                                className="text-brand-gray/50 font-heading text-6xl md:text-[200px] font-black absolute top-5 -left-5 md:-top-10 md:-left-10 opacity-20 pointer-events-none"
                            >
                                01
                            </motion.span>
                            <h3 className="text-3xl md:text-5xl font-heading font-black text-white/50 uppercase mb-2 md:mb-4">The Excuse</h3>
                            <p className="text-white/40 leading-relaxed text-xs md:text-base">"I don't have time. I'm too tired. I'll start tomorrow." The lies you tell yourself to stay comfortable.</p>
                        </div>
                    </div>

                    {/* "After" Side - Red, Energetic, overlays over "Before" based on scroll */}
                    <motion.div
                        style={{
                            clipPath: dynamicClipPath,
                            backgroundImage: `url("https://www.transparenttextures.com/patterns/cubes.png")`
                        }}
                        className="absolute inset-0 bg-brand-red flex items-center justify-end p-6 md:p-16 text-right origin-right"
                    >
                        {/* Subtle texture for the red side */}
                        <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>

                        <div className="relative z-10 max-w-[200px] md:max-w-md ml-auto">
                            <span className="text-black/10 font-heading text-6xl md:text-[200px] font-black absolute bottom-5 -right-5 md:-bottom-10 md:-right-10 pointer-events-none">02</span>
                            <h3 className="text-4xl md:text-6xl font-heading font-black text-white uppercase mb-2 md:mb-4 drop-shadow-lg">The Reality</h3>
                            <p className="text-white/90 leading-relaxed font-medium text-xs md:text-base">You forge yourself in the fire. Every rep is a down payment on the warrior you are becoming.</p>
                        </div>
                    </motion.div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-6 left-0 w-full flex justify-center z-20 pointer-events-none">
                        <motion.div
                            initial={{ y: -5, opacity: 0.5 }}
                            animate={{ y: 5, opacity: 1 }}
                            transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
                            className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
                        >
                            <span className="w-1 h-3 bg-brand-red rounded-full animate-bounce"></span>
                            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold text-white/70">Keep Scrolling to Evolve</span>
                        </motion.div>
                    </div>
                </div>

            </div>
        </section>
    );
}
