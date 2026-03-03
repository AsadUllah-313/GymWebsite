import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';
import Button from './Button';

const navLinks = [
    { name: 'Home', path: '#home' },
    { name: 'The Pain', path: '#pain' },
    { name: 'The Grind', path: '#grind' },
    { name: 'Transformation', path: '#transformation' },
    { name: 'Cult', path: '#cult' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle smooth scrolling to sections when hash changes or link is clicked
    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                // slight delay to ensure lenis/DOM is ready
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [location]);

    const handleNavClick = (e, path) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        navigate(path);
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 1 }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-4 md:px-8",
                    isScrolled ? "py-4 bg-brand-dark/80 backdrop-blur-md border-b border-white/10 shadow-lg" : "py-6 bg-transparent"
                )}
            >
                <div className="container mx-auto flex items-center justify-between">

                    {/* Logo */}
                    <Link to="/" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2 group cursor-pointer z-50">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-red rounded-sm flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-[0_0_15px_rgba(255,30,30,0.5)]">
                            <span className="text-white font-heading font-black text-xl md:text-2xl tracking-tighter -ml-0.5">G</span>
                        </div>
                        <span className="text-xl md:text-2xl font-heading font-black text-white uppercase tracking-tighter text-glow group-hover:text-brand-red transition-colors">
                            THE GRIND
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        <div className="flex gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={(e) => handleNavClick(e, link.path)}
                                    className="font-heading font-bold text-sm uppercase tracking-widest text-white/70 hover:text-white hover:text-glow transition-all"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                        <Button variant="outline" className="px-6 py-2 text-sm md:text-sm" onClick={() => navigate('#join')}>
                            Join Now
                        </Button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden relative z-50 p-2 text-white hover:text-brand-red transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[90] bg-brand-dark/95 backdrop-blur-xl flex flex-col items-center justify-center lg:hidden"
                    >
                        <div className="flex flex-col items-center gap-8 w-full px-6">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 + 0.2 }}
                                    className="w-full text-center"
                                >
                                    <Link
                                        to={link.path}
                                        onClick={(e) => handleNavClick(e, link.path)}
                                        className="font-heading font-black text-4xl uppercase tracking-tighter text-white hover:text-brand-red hover:text-glow transition-all block w-full"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: navLinks.length * 0.1 + 0.2 }}
                                className="mt-8 w-full max-w-xs mx-auto"
                            >
                                <Button variant="primary" className="w-full py-4 text-xl" onClick={(e) => handleNavClick(e, '#join')}>
                                    Start The War
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
