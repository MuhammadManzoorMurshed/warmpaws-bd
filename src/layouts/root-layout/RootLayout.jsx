import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '../../components/header/Header';
import Hero from '../../components/hero/Hero';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../../components/footer/Footer';

const RootLayout = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode='wait'>
            <motion.div
                key={location.pathname}
                initial={{ y: -15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}>
                <header className='relative m-6'>
                    <Header />
                    <Hero />
                </header>

                <main>
                    <Outlet />
                </main>

                <footer>
                    <Footer />
                </footer>
            </motion.div>
        </AnimatePresence>
    );
};

export default RootLayout;