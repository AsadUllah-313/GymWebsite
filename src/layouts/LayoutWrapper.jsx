import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

export default function LayoutWrapper({ children }) {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <div className="relative min-h-screen w-full bg-brand-dark overflow-hidden">
            <div className="grain-overlay"></div>
            <main className="relative z-10 w-full">
                {children}
            </main>
        </div>
    );
}
