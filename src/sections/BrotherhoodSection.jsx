import React, { useState, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

export default function BrotherhoodSection() {
    const { scrollYProgress } = useScroll({
        offset: ["start end", "end start"]
    });
    const mobileImgY = useTransform(scrollYProgress, [0, 1], [50, -50]);

    return (
        <section className="relative bg-brand-dark py-24 md:py-32 overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">

                    {/* Text and Stats */}
                    <div className="space-y-10 md:space-y-12">
                        <div>
                            <motion.h2
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ type: "spring", stiffness: 80 }}
                                className="text-5xl md:text-7xl font-heading font-black text-white uppercase leading-[0.9] mb-4 md:mb-6"
                            >
                                Not a Gym. <br />
                                <span className="text-brand-red">A Cult.</span>
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                                className="text-white/60 text-base md:text-xl font-light max-w-md"
                            >
                                Drop the ego at the door, but bring your soul. This is a brotherhood of savages dedicated to getting better every single day. Average is our enemy.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 md:gap-8 pt-6 md:pt-8 border-t border-white/10">
                            <StatCounter end={500} suffix="+" label="Transformations" />
                            <StatCounter end={97} suffix="%" label="Retention Rate" />
                            <StatCounter end={12} suffix="k" label="Pounds Lifted Daily" />
                            <StatCounter end={0} suffix="" label="Excuses Accepted" textColor="text-white text-glow" />
                        </div>
                    </div>

                    {/* Mobile Imagery (Parallax Single Image) */}
                    <motion.div
                        style={{ y: mobileImgY }}
                        className="relative h-[400px] w-full block md:hidden mt-8 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(255,30,30,0.15)] ring-1 ring-white/10"
                    >
                        <motion.img
                            initial={{ scale: 1.2, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1470&auto=format&fit=crop"
                            className="w-full h-full object-cover grayscale"
                            alt="Community"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent opacity-80" />
                    </motion.div>

                    {/* Desktop Imagery Grid (Overlapping Images) */}
                    <div className="relative h-[600px] w-full hidden md:block group">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, type: "spring" }}
                            className="absolute top-0 right-0 w-2/3 h-2/3 z-10 grayscale group-hover:grayscale-0 group-hover:rotate-2 transition-all duration-700 ease-out"
                        >
                            <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1469&auto=format&fit=crop" className="w-full h-full object-cover rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)]" alt="Community lifting" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                            className="absolute bottom-0 left-0 w-2/3 h-2/3 z-20 grayscale group-hover:grayscale-0 group-hover:-rotate-2 transition-all duration-700 ease-out ring-4 ring-brand-dark"
                        >
                            <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1470&auto=format&fit=crop" className="w-full h-full object-cover rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)]" alt="Gym high five" />
                        </motion.div>

                        {/* Ambient Glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-red/30 rounded-full blur-[100px] pointer-events-none -z-10 group-hover:bg-brand-red/50 transition-colors duration-700" />
                    </div>

                </div>
            </div>
        </section>
    );
}

function StatCounter({ end, suffix, label, textColor = "text-brand-red" }) {
    const [count, setCount] = useState(0);
    const ref = React.useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (inView) {
            let start = 0;
            if (end === 0) {
                setCount(0);
                return;
            }

            const duration = 2000;
            const incrementTime = 30;
            const step = end / (duration / incrementTime);

            const timer = setInterval(() => {
                start += step;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, incrementTime);

            return () => clearInterval(timer);
        }
    }, [end, inView]);

    return (
        <motion.div
            ref={ref}
            className="space-y-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <div className={`text-3xl md:text-5xl font-heading font-black ${textColor}`}>
                {count}{suffix}
            </div>
            <div className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-white/50">
                {label}
            </div>
        </motion.div>
    );
}
