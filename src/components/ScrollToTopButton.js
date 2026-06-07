'use client'
import React,{useState, useEffect} from 'react';
import {FaChevronCircleUp} from "react-icons/fa"


function ScrollToTopButton() {
    const [showBtn, setShowBtn] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        const handleScroll = () => {
            if (window.scrollY > 800) {
                setShowBtn(true);
            } else {
                setShowBtn(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [mounted])

    const ScrollToTop = () => {
        window.scroll({ top: 0, behavior: "smooth" })
    }

    if (!mounted) return null;

    return (
        <div className='w-full'>
            <button onClick={ScrollToTop} className={showBtn ? ' fixed bottom-2 right-2 z-50  ' : ' hidden'}>
                <FaChevronCircleUp size={30} style={{color:"#BF953F", }}/>
            </button>
        </div>
    );
}

export default ScrollToTopButton;