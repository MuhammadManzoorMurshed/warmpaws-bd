import React from 'react';
import './../../../index.css'
import { motion } from "framer-motion";

const HeroContent = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15
            }
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className='absolute left-1/8 top-2/7 lg:top-1/4 z-50'
        >
            <motion.div variants={itemVariants} className='font-fredoka font-black text-2xl md:text-3xl lg:text-5xl xl:text-7xl text-white'>
                <h2>The Best Pets <br className='hidden md:block'/>
                    <span className='text-[#f8721f]'> Grooming</span> Soon
                </h2>
            </motion.div>

            <motion.div variants={itemVariants} className='text-white text-[10px] lg:text-sm xl:text-base my-3 lg:my-4 xl:my-6'>
                <p>We blend professional grooming with compassionate care to deliver</p>
                <p>clean, stylish results your pet will love</p>
            </motion.div>

            <motion.div variants={itemVariants} className='space-x-4'>
                <button className='btn bg-[#f8721f] border-0 text-white rounded-full text-xs lg:text-base h-8 lg:h-10'>Make An Appointment</button>
                <button className='btn hover:bg-[#f8721f] transition transform hover:scale-105 duration-500 rounded-full bg-transparent text-white text-xs lg:text-base h-8 lg:h-10'>Browse All Services</button>
            </motion.div>
        </motion.div>
    );
};

export default HeroContent;