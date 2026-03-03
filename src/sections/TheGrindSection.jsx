import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const programs = [
    {
        title: "Savage Strength",
        desc: "Powerlifting. Olympic lifting. Raw power. No machines, just iron and grit.",
        image: "https://images.unsplash.com/photo-1534438327276-[...]" // Placeholder, will fix
    },
    {
        title: "Combat Conditioning",
        desc: "MMA-style conditioning. High intensity. Break your lungs before your opponent breaks you.",
        image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed"
    },
    {
        title: "Body Recomp",
        desc: "Burn fat. Build lean muscle. A calculated approach to ultimate aesthetics.",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b"
    }
];

export default function TheGrindSection() {
    const targetRef = useRef(null);

    // Horizontal Scroll Setup
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Need to map the scroll percentage to the x-axis movement
    // -100% moves the first slide out of view. We want to move (n-1) slides.
    // We use 200vh instead of 300vh to reduce the scroll distance and eliminate the huge gap!
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);

    return (
        <section ref={targetRef} className="relative h-[200vh] bg-[#0a0a0a]">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">

                {/* Section Intro Content Fixed on Left */}
                <div className="absolute left-0 top-0 h-full w-full md:w-1/3 flex flex-col justify-center px-8 z-20 pointer-events-none">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-heading font-black text-white uppercase leading-none drop-shadow-2xl"
                    >
                        The <br /> <span className="text-brand-red text-glow">Grind.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-white/70 mt-4 max-w-sm hidden md:block" // Hidden on mobile so cards are visible
                    >
                        We don't do generic workouts. We build machines. Choose your weapon and prepare for war.
                    </motion.p>
                </div>

                {/* Horizontal Scrolling Cards */}
                <motion.div style={{ x }} className="flex gap-8 px-8 md:pl-[35vw] absolute left-0">
                    {programs.map((prog, i) => (
                        <ProgramCard key={i} index={i} program={prog} />
                    ))}
                </motion.div>

            </div>
        </section>
    );
}

function ProgramCard({ program, index }) {
    // We use typical stock photos for the demo
    const images = [
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1470&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop"
    ];

    return (
        <div className="w-[85vw] md:w-[60vw] lg:w-[45vw] h-[60vh] md:h-[70vh] flex-shrink-0 relative overflow-hidden group rounded-2xl md:rounded-3xl shadow-2xl ring-1 ring-white/10">

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-80" />

            {/* Image */}
            <motion.img
                src={images[index]}
                alt={program.title}
                className="w-full h-full object-cover object-center grayscale mix-blend-luminosity brightness-75 md:transition-transform md:duration-700 md:group-hover:scale-110 md:group-hover:grayscale-0"
            />

            {/* Card Content */}
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20 md:translate-y-4 transition-transform duration-300 md:group-hover:translate-y-0">
                <h3 className="text-3xl md:text-5xl font-heading font-black text-white uppercase mb-2 md:mb-4 shadow-black drop-shadow-lg">
                    {program.title}
                </h3>

                <p className="text-white/80 text-sm md:text-lg mb-4 md:mb-6 max-w-md md:opacity-0 transition-opacity duration-300 md:group-hover:opacity-100 md:delay-100">
                    {program.desc}
                </p>

                {/* Animated Progress Bar stats example */}
                <div className="space-y-3 md:space-y-4 md:opacity-0 transition-opacity duration-300 md:group-hover:opacity-100 md:delay-200">
                    <StatBar label="Intensity" value="98%" />
                    <StatBar label="Discipline Required" value="100%" />
                </div>
            </div>
        </div>
    );
}

function StatBar({ label, value }) {
    return (
        <div className="w-full max-w-xs">
            <div className="flex justify-between text-[10px] md:text-xs font-bold uppercase text-white tracking-wider mb-1">
                <span>{label}</span>
                <span className="text-brand-red">{value}</span>
            </div>
            <div className="h-1 bg-white/20 w-full overflow-hidden">
                <motion.div
                    initial={{ x: "-100%" }}
                    whileInView={{ x: "0%" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-brand-red box-glow"
                    style={{ width: value }}
                />
            </div>
        </div>
    );
}
