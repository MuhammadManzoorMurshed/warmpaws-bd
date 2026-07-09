import React from 'react';
import Navbar from './navbar/Navbar';

const Header = () => {
    return (
        < nav className='absolute left-2 sm:left-4 md:left-8 lg:left-12 top-2 sm:top-3 md:top-4 lg:top-6 right-2 sm:right-6 md:right-8 lg:right-12 z-50' >
            <Navbar />
        </nav >
    );
};

export default Header;