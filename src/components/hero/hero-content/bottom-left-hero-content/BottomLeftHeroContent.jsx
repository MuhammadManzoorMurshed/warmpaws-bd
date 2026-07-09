import React from 'react';
import { FaStar } from 'react-icons/fa';
import { FaCircleUser } from 'react-icons/fa6';

const BottomLeftHeroContent = () => {
    return (
        <div className='flex gap-4 justify-start items-center max-w-[32vw]'>
            <div className='flex flex-col xl:flex-row xl:justify-start xl:items-center'>
                <FaCircleUser className='w-6 h-6 md:w-8 md:h-8 lg:w-10 xl:w-15 lg:h-10 xl:h-15 border-2 border-red-500 rounded-full z-0' />
                <FaCircleUser className='-mt-2.5 lg:-mt-3 xl:-ml-5 xl:mt-0 w-6 h-6 md:w-8 md:h-8 lg:w-10 xl:w-15 lg:h-10 xl:h-15 border-2 border-red-500 rounded-full z-10' />
                <FaCircleUser className='-mt-2.5 lg:-mt-3 xl:-ml-5 xl:mt-0 w-6 h-6 md:w-8 md:h-8 lg:w-10 xl:w-15 lg:h-10 xl:h-15 border-2 border-red-500 rounded-full z-20' />
            </div>
            <div>
                <div className='flex gap-1 text-yellow-500 mb-3'>
                    <FaStar className='w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5' />
                    <FaStar className='w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5' />
                    <FaStar className='w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5' />
                    <FaStar className='w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5' />
                    <FaStar className='w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5' />
                </div>
                <p className='font-semibold text-xs md:text-base lg:text-lg text-gray-500'>4.9 reviews based on 150k+ Feedbacks</p>
            </div>
        </div>
    );
};

export default BottomLeftHeroContent;