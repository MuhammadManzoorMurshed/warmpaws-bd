import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceDetailsHeader from '../../components/service-details-header/ServiceDetailsHeader';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../../components/footer/Footer';

const ServicesLayout = () => {
    const location = useLocation();
    const headerTitle = {
        component: location.pathname === '/services' ? 'services' : location.pathname === '/services/my-profile' ? 'my-profile' : 'service-details'
    };

    return (
        <AnimatePresence mode='wait'>
            <motion.div
                key={location.pathname}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}>
                <header className='m-6'>
                    <ServiceDetailsHeader headerTitle={headerTitle.component} />
                </header>

                <main className='mx-18 my-25'>
                    <Outlet />
                </main>

                <footer>
                    <Footer />
                </footer>
            </motion.div>
        </AnimatePresence>
    );
};

export default ServicesLayout;