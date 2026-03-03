import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-brand-dark py-12 border-t border-white/5 relative z-10 w-full overflow-hidden">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center opacity-60 hover:opacity-100 transition-opacity duration-300">

                {/* Brand */}
                <div className="text-2xl font-heading font-black text-white uppercase tracking-tighter mb-6 md:mb-0 text-glow">
                    THE <span className="text-brand-red">GRIND</span>
                </div>

                {/* Links */}
                <div className="flex gap-8 text-sm uppercase tracking-widest font-bold">
                    <a href="#" className="text-white hover:text-brand-red transition-colors">Instagram</a>
                    <a href="#" className="text-white hover:text-brand-red transition-colors">Youtube</a>
                    <a href="#" className="text-white hover:text-brand-red transition-colors">Contact</a>
                </div>

                {/* Copyright */}
                <div className="text-xs text-white/40 mt-6 md:mt-0 font-light tracking-wider">
                    &copy; {new Date().getFullYear()} The Grind. All Rights Reserved.
                </div>

            </div>
        </footer>
    );
}
