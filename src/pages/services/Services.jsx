import React from 'react';
import { useLoaderData } from 'react-router-dom';
import PetService from '../../components/pet-service/PetService';

const Services = () => {
    const petServices = useLoaderData();
    console.log(petServices);

    return (
        <>
            {/* Service Cards */}
            <div>
                <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 justify-between gap-12'>
                    {
                        petServices.map(petService => {
                            return (
                                <PetService key={petService.serviceId} petService={petService} />
                            )
                        })
                    }
                </div>
                {/* <button className='btn btn-primary block mx-auto mt-12 w-1/4 h-15 text-xl bg-[#f8721f] border-0'>See All Services</button> */}
            </div>
        </>
    );
};

export default Services;