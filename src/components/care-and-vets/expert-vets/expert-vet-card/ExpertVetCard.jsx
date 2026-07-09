import React from 'react';
import alinaMaisnerImage from './../../../../assets/alina-maisner.png';
import { motion } from 'framer-motion';

const ExpertVetCard = ({ index = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ scale: 1.02 }}
            transition={{
                duration: 0.5,
                delay: index * 0.12,
                ease: "easeOut",
                scale: { duration: 0.2 }
            }}
            className='flex justify-start items-center gap-6 border-2 border-[#f6f2ed] rounded-3xl px-8 md:px-2 lg:px-8 py-4 cursor-pointer'
        >
            <img className='border-2 border-[#f8721f] rounded-full' src={alinaMaisnerImage} alt="" />
            <div>
                <h3 className='font-bold text-2xl'>Alina Maisner</h3>
                <p>Pet Sitter</p>
            </div>
        </motion.div>
    );
};

export default ExpertVetCard;