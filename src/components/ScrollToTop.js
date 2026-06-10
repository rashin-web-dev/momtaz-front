"use client";
import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation'

function ScrollToTop() {
    const pathname = usePathname();

    useEffect(() => {
        if (typeof window === "undefined") return;
        if (typeof document === "undefined") return;
        
        if (window.location.hash) {
            const element = document.querySelector(window.location.hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname]);

    return null;
}

export default ScrollToTop;