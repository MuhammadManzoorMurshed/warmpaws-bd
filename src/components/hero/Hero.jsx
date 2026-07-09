import React from 'react';
import HeroContent from './hero-content/HeroContent';
import Header from './../header/Header';
import HeroSlider from './hero-slider/HeroSlider';
import BottomLeftHeroContent from './hero-content/bottom-left-hero-content/BottomLeftHeroContent';
import BottomRightHeroContent from './hero-content/bottom-right-hero-content/BottomRightHeroContent';
import RingWrappedButton from './ring-wrapped-button/RingWrappedButton';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <>
            <HeroSlider />

            {/* Hero Content */}
            <HeroContent />
            <motion.div
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                className='absolute -bottom-6 xl:bottom-6 left-0 xl:left-12 z-50'
            >
                <BottomLeftHeroContent />
            </motion.div>
            <motion.div
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                className='absolute -bottom-6 xl:bottom-10 right-0 xl:right-12 z-50'
            >
                <BottomRightHeroContent />
            </motion.div>

            {/* Ring-wrapped Button */}
            <motion.div
                initial={{ scale: 0, opacity: 0, x: "-50%" }}
                animate={{ scale: 1, opacity: 1, x: "-50%" }}
                transition={{ type: "spring", stiffness: 120, damping: 14, delay: 1.0 }}
                className='absolute bottom-3 md:bottom-4 lg:bottom-5 xl:bottom-8 left-1/2 z-100'
            >
                <RingWrappedButton />
            </motion.div>
        </>
    );
};

export default Hero;