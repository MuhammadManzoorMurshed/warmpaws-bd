import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import pet1 from './../../../assets/pet1.jpg';
import pet2 from './../../../assets/pet2.jpg';
import pet3 from './../../../assets/pet3.jpg';
import pet4 from './../../../assets/pet5.jpg';

const HeroSlider = () => {
    return (
        <>
            {/* Hero Sliders & Layout */}
            <svg width="0" height="0" aria-hidden="true">
                <defs>
                    <clipPath id="clip" clipPathUnits="objectBoundingBox">
                        <path d='M 0 0 
                        L 1 0 
                        L 1 0.77 
                        A 0.05 0.04 0 0 1 0.985 0.80 
                        L 0.66 0.80 
                        A 0.05 0.04 0 0 0 0.65 0.83 
                        L 0.65 0.84
                        A 0.05 0.04 0 0 1 0.64 0.87
                        L 0.59 0.87
                        A 0.05 0.05 0 0 0 0.58 0.90 
                        A 0.05 0.06 0 0 1 0.42 0.90 
                        A 0.05 0.05 0 0 0 0.41 0.87 
                        L 0.36 0.87
                        A 0.05 0.04 0 0 1 0.35 0.84 
                        L 0.35 0.83
                        A 0.05 0.04 0 0 0 0.34 0.80
                        L 0.01 0.8 
                        A 0.05 0.04 0 0 1 0 0.77 Z' />
                    </clipPath>
                </defs>
            </svg>

            {/* Swiper */}
            <Swiper
                modules={[Navigation, Autoplay, Pagination]}
                navigation={true}
                autoplay={{ delay: 2500 }}
                pagination={{ clickable: true }}
                loop={true}
                className='mySwiper rounded-4xl'
                style={
                    {
                        clipPath: "url(#clip)",
                        width: "100%",
                        height: "clamp(300px, 50vw, 1240px)"
                    }
                }
            >
                <SwiperSlide className='w-full h-full'>
                    <div className='relative w-full h-full'>
                        <img className='mx-auto w-full h-full object-cover' src={pet1} alt="" />
                        <div class="absolute inset-0 bg-black/50"></div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className='w-full h-full'>
                    <div className='relative w-full h-full'>
                        <img className='mx-auto w-full h-full object-cover' src={pet2} alt="" />
                        <div className='absolute inset-0 bg-black/50'></div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className='w-full h-full'>
                    <div className='relative w-full h-full'>
                        <img className='mx-auto w-full h-full object-cover' src={pet3} alt="" />
                        <div className='absolute inset-0 bg-black/50'></div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className='w-full h-full'>
                    <div className='relative w-full h-full'>
                        <img className='mx-auto w-full h-full object-cover' src={pet4} alt="" />
                        <div className='absolute inset-0 bg-black/50'></div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </>
    );
};

export default HeroSlider;