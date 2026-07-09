import React from 'react';
import SectionHeader from '../section-header/SectionHeader';
import pet5 from './../../assets/pet5.jpg';
import CareAndVetsCard from './care-and-vets-card/CareAndVetsCard';
import { motion } from 'framer-motion';

const CareAndVets = () => {
    const sectionHeaderData = {
        title: "Care Tips",
        headingPart1: "Winter Care Tips for Pets",
        headingPart2: false,
        button: [false, ""],
        description: [true, "Keep your pets warm, safe, and healthy all winter with simple tips on warmth, paw care, grooming, and nutrition."]
    }

    return (
        <div className='w-11/12 mx-auto'>
            <SectionHeader sectionHeaderData={sectionHeaderData} />

            <div className='flex flex-col xl:flex-row justify-between gap-8 overflow-hidden'>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className='xl:max-w-6/12'
                >
                    <img className='rounded-2xl w-full h-full object-cover' src={pet5} alt="" />
                </motion.div>
                <div className='space-y-4 flex-1'>

                    {
                        Array(3).fill(0).map((_, i) => (<CareAndVetsCard key={i} index={i} />))
                    }

                </div>
            </div>
        </div>
    );
};

export default CareAndVets;