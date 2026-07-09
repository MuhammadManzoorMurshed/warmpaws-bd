import React from 'react';
import { motion } from "framer-motion";
import RatingStars from './rating-stars/RatingStars';
import { FaBangladeshiTakaSign } from 'react-icons/fa6';
import { MdOutlineArrowOutward } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

const PetService = ({ petService }) => {
    const navigate = useNavigate();
    const { serviceId, image, serviceName, description, rating, price } = petService;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{
                duration: 0.5,
                ease: "easeOut",
                whileHover: { duration: 0.2, ease: "easeOut" }
            }}
            className='relative z-0 w-full h-125 '>
            <svg className='absolute z-10' width='0' height='0' aria-hidden='true'>
                <defs>
                    <clipPath id='clip1' clipPathUnits='objectBoundingBox'>
                        <path
                            d='M 0, 0
                            L 0.40, 0
                            A 0.09, 0.09 0 0 1 0.50, 0.1
                            L 0.60, 0.1
                            L 0.90, 0.1
                            A 0.09, 0.09 0 0 1 1, 0.2
                            L 1, 0.9
                            A 0.09 0.09 0 0 1 0.9, 1
                            L 0.1, 1
                            A 0.09, 0.09 0 0 1 0, 0.9
                            L 0, 0.1 
                            A 0.09, 0.09 0 0 1 0.1, 0 Z
                            '
                        />
                    </clipPath>
                </defs>
            </svg>

            <div className='absolute top-0.5 right-0.5 z-30 border-2 border-gray-200 rounded-full px-6 md:px-3 lg:px-5 py-2 flex justify-center items-center text-gray-400 hover:bg-[#f8721f] hover:text-white transition-colors duration-500'>
                <button onClick={() => navigate(`/services/${serviceId}`)} className='font-semibold text-md md:w-31 lg:w-40 cursor-pointer'>
                    View Details <MdOutlineArrowOutward className='inline text-2xl' />
                </button>
            </div>

            <div className='relative w-full h-125 bg-gray-200 z-40 bg-center bg-cover' style={{
                clipPath: 'url(#clip1)',
                backgroundImage: `url(${image})`
            }}>
                <div className='absolute inset-0 bg-black/50'></div>
                <div className='absolute bottom-4 rounded-4xl text-white mx-4 p-4 origin-bottom transition hover:bg-white hover:scale-y-101 hover:text-black/60 duration-500'>
                    <h3 className='font-fredoka font-normal text-3xl md:text-2xl lg:text-3xl'>{serviceName}</h3>
                    <p className='font-medium text-base md:text-sm lg:text-base text-justify my-3'>{description}</p>

                    {/* Rating-Price */}
                    <div className='flex justify-between'>
                        <div className='flex justify-start items-center gap-2'>
                            <span className='border-2 border-[#f8721f] rounded-full p-2 font-semibold'>{rating}</span>
                            <span className='flex gap-1 text-[#f8721f] text-2xl md:text-xl lg:text-2xl'>
                                <RatingStars rating={rating} />
                            </span>
                        </div>
                        <div className='flex justify-start items-center border-2 border-[#f8721f] p-2 rounded-full font-bold'>
                            <FaBangladeshiTakaSign />
                            <span>&nbsp;{price}</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default PetService;