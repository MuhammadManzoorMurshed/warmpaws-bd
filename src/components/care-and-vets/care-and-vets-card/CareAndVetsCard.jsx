import React from 'react';
import homeHeatIcon from './../../../assets/home-heat.png';
import { motion } from 'framer-motion';

const CareAndVetsCard = ({ index = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ scale: 1.02 }}
            transition={{
                duration: 0.5,
                delay: index * 0.12,
                ease: "easeOut",
                scale: { duration: 0.2 }
            }}
            className='relative'
        >
            <div className='relative flex justify-between items-start gap-2 p-6 bg-[#f6f2ed]' style={{
                clipPath: 'url(#clip2)'
            }}>
                <svg className='absolute' width={"0"} height={"0"} aria-hidden={"true"}>
                    <defs>
                        <clipPath id='clip2' clipPathUnits={"objectBoundingBox"}>
                            <path d='M 0, 0
                                L 0.88, 0
                                A 0.4, 0.4 0 0 1 0.90, 0.1
                                L 0.90, 0.15
                                A 0.4, 0.4 0 0 0 0.92, 0.25
                                L 0.98, 0.25
                                A 0.3, 0.3 0 0 1 1, 0.35
                                L 1, 0.9
                                A 0.4, 0.4 0 0 1 0.98, 1
                                L 0.02, 1 
                                A 0.4, 0.4 0 0 1 0, 0.9 
                                L 0, 0.1
                                A 0.4, 0.4 0 0 1 0.02, 0
                                Z' />
                        </clipPath>
                    </defs>
                </svg>

                <img className='w-16 h-16 border-2 border-white rounded-full p-1 shadow-sm' src={homeHeatIcon} alt="" />
                <div>
                    <h3 className='font-semibold text-3xl font-fredoka text text-gray-600'>Schedule a consultation</h3>
                    <div className='flex justify-between'>
                        <p className='text-[#f8721f] font-semibold'>Food & Health</p>
                        <div className='space-x-2'>
                            <span className='bg-[#f8721f50] font-semibold px-2.5 py-1 rounded-full'>Dogs</span>
                            <span className='bg-[#f8721f50] font-semibold px-2.5 py-1 rounded-full'>Cats</span>
                        </div>
                    </div>
                    <p className='font-normal text-base mt-4 text-gray-500'>Choose us for grooming excellence! Our team of skilled groomers brings expertise and a passion for perfection to every pet pampering session.</p>
                </div>
            </div>
            <p className='absolute top-2 right-3 font-bold text-3xl'>0{index + 1}</p>
        </motion.div>
    );
};

export default CareAndVetsCard;