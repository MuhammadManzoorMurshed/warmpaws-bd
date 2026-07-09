import React, { useRef, useState } from 'react';
import { TbCoinTaka, TbCurrencyTaka } from 'react-icons/tb';
import pet1 from './../../assets/pet1.jpg';
import { useLoaderData, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const ServiceDetails = () => {
    const { id } = useParams();
    // const nameInputRef = useRef(null);
    const [showForm, setShowForm] = useState(false);
    const petServices = useLoaderData();

    const petService = petServices.find(ps => ps.serviceId === Number(id));
    console.log("PS in SD: ", petService);

    const { image, category, serviceName, description, rating, slotsAvailable, price, providerName, providerEmail } = petService;

    const handleFormSubmit = (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;

        toast.success(`Service booked successfully for ${name} whose email is ${email}!`);
        form.reset();
        setShowForm(false);
    }

    return (
        <div className='flex justify-between gap-8'>
            <div className='flex-2'>
                <div>
                    <img className='w-full h-125 object-cover origin-center rounded-3xl' src={image} alt="" />
                    <p className='font-medium text-lg text-[#f8721f] mt-6 mb-4'>{category}</p>
                    <h3 className='font-semibold text-3xl font-fredoka'>{serviceName}</h3>
                    <div className='text-lg text-black/60 my-4 text-justify'>
                        <p>{description}</p>
                        <p className='mt-4'>Our Full-Service Grooming includes everything your pet needs to look, feel, and smell their best. Whether it’s your pup’s first spa day or a routine visit, our trained groomers provide gentle care in a calm, clean environment. We tailor every session to your pet’s breed, coat type, and personality.</p>
                    </div>
                </div>

                <div className='flex justify-between gap-4'>
                    <div className='text-center'>
                        <p className='font-bold text-lg'>Rating</p>
                        <p className='bg-[#f8721f25] rounded-full px-6 py-1 mt-2 text-[#f8721f] font-bold'>{rating}</p>
                    </div>
                    <div className='text-center'>
                        <p className='font-bold text-lg'>Slots Available</p>
                        <p className='bg-[#f8721f25] rounded-full px-6 py-1 mt-2 text-[#f8721f] font-bold'>{slotsAvailable}</p>
                    </div>
                    <div className='text-center'>
                        <p className='font-bold text-lg'>Price</p>
                        <p className='flex flex-row items-center bg-[#f8721f25] rounded-full px-6 py-1 mt-2 text-[#f8721f] font-bold'><TbCurrencyTaka className='' /> <span>{price}</span></p>
                    </div>
                </div>

                <div className='flex justify-between items-end mt-6 border border-gray-100 rounded-2xl p-6 shadow-sm'>
                    <button onClick={() => {
                        setShowForm(true)
                    }} className='btn font-fredoka text-lg border-[#f8721f] h-12 border-2'>Click To Book The Service</button>
                    <div className='text-right'>
                        <h4 className='font-semibold font-fredoka text-xl'>Provider</h4>
                        <p className='text-lg text-black/75 font-medium'>{providerName}</p>
                        <p className='text-lg text-black/75 font-medium'>{providerEmail}</p>
                    </div>
                </div>
            </div>

            <div className='flex-1 bg-[#f8721f10] flex justify-between flex-col gap-4 p-4 rounded-2xl'>
                <div className='space-y-2'>
                    <h3 className='font-semibold text-3xl mb-6'>Top Services</h3>

                    {
                        Array(3).fill(0).map((_, i) => {
                            return (
                                <div key={i} className='bg-white p-4 rounded-2xl shadow-sm cursor-pointer'>
                                    <img className='w-full h-60 object-cover rounded-2xl' src={pet1} alt="" />
                                    <p className='font-semibold font-fredoka text-xl mt-4'>Heated Bed Setup & Home Comfort Consult</p>
                                </div>
                            )
                        })
                    }

                </div>

                <div></div>

                <AnimatePresence>
                {
                    showForm && (
                        <motion.form
                            initial={{ opacity: 0, height: 0, scale: 0.95 }}
                            animate={{ opacity: 1, height: "auto", scale: 1 }}
                            exit={{ opacity: 0, height: 0, scale: 0.95 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            onSubmit={handleFormSubmit}
                            className='space-y-4 border-5 rounded-3xl border-white p-4 bg-[#f8721f25] overflow-hidden'
                            action=""
                        >
                            <input autoFocus className='input w-full h-15 border-0 rounded-3xl text-lg' type="text" name="name" id="" placeholder='@ Type your name here' /> <br />
                            <input className='input w-full h-15 border-0 rounded-3xl text-lg' type="email" name="email" id="" placeholder='@ Type your email here' /> <br />
                            <input className='btn btn-secondary bg-[#f8721f] border-0 w-full h-15 rounded-3xl text-lg' type="submit" value="Book" />
                        </motion.form>
                    )
                }
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ServiceDetails;