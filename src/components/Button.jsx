import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export default function Button({
    children,
    variant = 'primary',
    className,
    ...props
}) {
    const baseStyles = "relative inline-flex items-center justify-center font-heading tracking-wide uppercase px-8 py-4 text-[16px] md:text-lg font-bold transition-all duration-300 overflow-hidden cursor-pointer";

    const variants = {
        primary: "bg-brand-red text-white hover:bg-[#d61313] box-glow",
        outline: "border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {variant === 'primary' && (
                <span className="absolute inset-0 z-0 bg-white/20 opacity-0 transition-opacity duration-300 hover:opacity-100 mix-blend-overlay"></span>
            )}
        </motion.button>
    );
}
