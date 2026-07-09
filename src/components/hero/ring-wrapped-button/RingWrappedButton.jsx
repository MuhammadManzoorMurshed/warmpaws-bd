import React from 'react';
import { FaArrowDown } from 'react-icons/fa';
import { FaArrowDown19 } from 'react-icons/fa6';

const RingWrappedButton = () => {
    return (
        <div className='relative ring-wrap h-18 w-18 sm:h-20 sm:w-20 md:h-25 md:w-25 lg:h-30 xl:h-37.5 lg:w-30 xl:w-37.5'>
            {/* <h3>Text Ring</h3> */}
            {/* Rotating Text Ring */}
            <svg className="text-ring" viewBox="0 0 160 160" aria-hidden="true">
                <defs>
                    <path id="circlePath" d='M80, 80 m-65, 0 a65, 65 0 1 1 130, 0 a65, 65 0 1 1 -130, 0'/>
                </defs>

                <text className="ring-text" fill='white'>
                    <textPath href="#circlePath" startOffset="50%" textAnchor="middle" textLength="400">
                        WE HAVE 10 YEARS OF EXPERIENCE •••
                    </textPath>
                </text>
            </svg>

            <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-gray-500 w-12 h-12 rounded-full p-4 flex justify-center items-center hover:bg-[#f8721f] hover:text-white'>
                <button className=''>
                    <FaArrowDown className='w-5 h-5 ' />
                </button>
            </div>
        </div>

    );
};

export default RingWrappedButton;