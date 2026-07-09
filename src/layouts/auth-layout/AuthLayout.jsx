import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ServiceDetailsHeader from '../../components/service-details-header/ServiceDetailsHeader';
import Footer from '../../components/footer/Footer';

const AuthLayout = () => {
    const location = useLocation();

    const headerTitle = {
        component: location.pathname === '/authentication' || location.pathname === '/authentication/register' ? 'register' : location.pathname === '/authentication/login' ? 'login' : ''
    }

    console.log(headerTitle)

    return (
        <AnimatePresence mode='wait'>
            <motion.div
                key={location.pathname}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
            >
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

export default AuthLayout;