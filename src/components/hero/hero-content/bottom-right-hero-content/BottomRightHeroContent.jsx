import React from 'react';

const BottomRightHeroContent = () => {
    return (
        <div className='flex justify-between items-center gap-5 max-w-[32vw]'>
            <div>
                <h2 className='font-medium text-xl md:text-2xl lg:text-3xl xl:text-5xl font-fredoka'>262+</h2>
                <p className='font-semibold text-xs md:text-sm lg:text-lg text-gray-500'>Panpered Pets</p>
            </div>
            <div>
                <h2 className='font-medium text-xl md:text-2xl lg:text-3xl xl:text-5xl font-fredoka'>250+</h2>
                <p className='font-semibold text-xs md:text-sm lg:text-lg text-gray-500'>Team Members</p>
            </div>
            <div>
                <h2 className='font-medium text-xl md:text-2xl lg:text-3xl xl:text-5xl font-fredoka'>100+</h2>
                <p className='font-semibold text-xs md:text-sm lg:text-lg text-gray-500'>Positive reviews</p>
            </div>
        </div>
    );
};

export default BottomRightHeroContent;