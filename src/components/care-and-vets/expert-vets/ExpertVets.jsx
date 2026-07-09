import React from 'react';
import SectionHeader from '../../section-header/SectionHeader';
import alinaMaisnerImage1 from './../../../assets/alina-maisner1.png';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';
import ExpertVetCard from './expert-vet-card/ExpertVetCard';
import { motion } from 'framer-motion';

const ExpertVets = () => {
    const sectionHeaderData = {
        title: "Expert Vets",
        headingPart1: "Meet Our Expert Vets",
        headingPart2: false,
        button: [false, ""],
        description: [true, "Meet Our Expert Vets: Connect with trusted, experienced veterinarians dedicated to your pet’s health and comfort."]
    }

    return (
        <div className='overflow-hidden'>
            <SectionHeader sectionHeaderData={sectionHeaderData} />

            <div className='xl:flex gap-6'>
                <div className='flex-1 md:grid md:grid-cols-2 lg:grid-cols-1 gap-4 space-y-4'>
                    {
                        Array.from({length: 3}).map((_, i) => (
                            <ExpertVetCard key={i} index={i} />
                        ))
                    }
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className='flex-2 xl:flex bg-[#f6f2ed] gap-10 py-6 px-12 rounded-3xl mt-6 xl:mt-0'
                >
                    <img className='rounded-2xl w-full xl:w-1/2 object-cover' src={alinaMaisnerImage1} alt="" />
                    <div className='flex flex-col flex-1'>
                        <div className='mb-6'>
                            <h3 className='font-semibold font-fredoka text-[40px]'>Alina Maisner</h3>
                            <p className='font-semibold text-xl'>Pet Sitter</p>
                            <p className='my-6 text-justify text-black/50 text-lg'>Emma leads our team with a passion for animal welfare and years of experience.

                                Although expert groomers themselves, lots of cats like being brushed and it’s a great way of bonding with your cat. As well as fewer hairballs and less shedding, grooming your cats will imitate how they groom each other naturally and increase affection for you as a result.</p>
                            <div className='text-right'>
                                <button className='btn w-full sm:w-1/2 rounded-full bg-[#f8721f] text-white text-xl py-4 h-auto'>View Details</button>
                            </div>
                        </div>

                        <div className='mt-auto flex justify-end gap-4 text-black/75'>
                            <FaFacebook className='w-6 h-6 hover:border hover:border-[#f8721f] hover:text-[#f8721f] hover:rounded-full hover:p-1 cursor-pointer' />
                            <FaTwitter className='w-6 h-6 hover:border hover:border-[#f8721f] hover:text-[#f8721f] hover:rounded-full hover:p-1 cursor-pointer' />
                            <FaInstagram className='w-6 h-6 hover:border hover:border-[#f8721f] hover:text-[#f8721f] hover:rounded-full hover:p-1 cursor-pointer' />
                            <FaLinkedin className='w-6 h-6 hover:border hover:border-[#f8721f] hover:text-[#f8721f] hover:rounded-full hover:p-1 cursor-pointer' />
                            <FaYoutube className='w-6 h-6 hover:border hover:border-[#f8721f] hover:text-[#f8721f] hover:rounded-full hover:p-1 cursor-pointer' />
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ExpertVets;