import React from 'react';
import pet6 from './../../assets/pet2.jpg';
import Header from '../header/Header';

const ServiceDetailsHeader = ({ headerTitle }) => {
    return (
        <div className='relative'>
            <svg className='' width={"0"} height={"0"} aria-hidden={"true"}>
                <defs>
                    <clipPath id='clip3' clipPathUnits="objectBoundingBox">
                        <path d='
                            M 0 1 
                            L 0.23 1
                            A 0.04 0.06 0 0 0 0.25 0.94
                            L 0.25 0.92
                            A 0.04 0.06 0 0 1 0.27 0.86
                            L 0.73 0.86
                            A 0.04 0.06 0 0 1 0.75 0.92
                            L 0.75 0.94
                            A 0.04 0.06 0 0 0 0.77 1
                            L 1 1
                            L 1, 0
                            L 0 0
                             Z'
                        />
                    </clipPath>
                </defs>
            </svg>

            <div className=' h-130 rounded-4xl bg-center bg-cover relative' style={{
                clipPath: 'url(#clip3)',
                backgroundImage: `url(${pet6})`
            }}>
                <div className='px-12 py-6'>
                    <Header />
                </div>
                <div className='bg-black/25 inset-0 absolute rounded-4xl'></div>
                <h1 className='text-white font-semibold text-5xl font-fredoka absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>{
                    headerTitle === 'services' ? 'Services' : headerTitle === 'register' ? 'Register' : headerTitle === 'login' ? 'Login' : headerTitle === 'my-profile' ? 'My Profile' : 'Service Details'
                }</h1>
            </div >
            <h1 className={`font-medium text-2xl font-fredoka absolute bottom-4 left-1/2 -translate-x-1/2 ${headerTitle === 'services' || headerTitle === 'my-profile' ? 'text-[#f8721f]' : ''}`}>
                {
                    headerTitle === 'services' ? 'All Pet Services Are' : headerTitle === 'register' || headerTitle === 'login' ? 'Authentication' : headerTitle === 'my-profile' ? 'My Personal Information' : 'Services'
                }
                {
                    headerTitle !== 'services' && headerTitle !== 'my-profile' ? '>' : ''
                } <span className='text-[#f8721f]'>
                    {
                        headerTitle === 'service-details' ? 'Service Details' : headerTitle === 'register' ? 'Register' : headerTitle === 'login' ? 'Login' : ''
                    }</span></h1>
        </div>
    );
};

export default ServiceDetailsHeader;