import React from 'react';
import PetService from '../../components/pet-service/PetService';
import SectionHeader from '../../components/section-header/SectionHeader';
import CareAndVets from '../../components/care-and-vets/CareAndVets';
import ExpertVets from '../../components/care-and-vets/expert-vets/ExpertVets';
import { useLoaderData, useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const petServices = useLoaderData();

    const sectionHeaderData = {
        title: "Our Service",
        headingPart1: "Our All Grooming",
        headingPart2: "Services Includes",
        button: [true, "Browse All Service"],
        description: [false, ""]
    }

    return (
        <div className='w-11/12 mx-auto mt-25'>
            <SectionHeader sectionHeaderData={sectionHeaderData} />

            {/* Service Cards */}
            <div>
                <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 justify-between gap-12'>
                    {
                        petServices.slice(0, 6).map(petService => {
                            return (
                                <PetService key={petService.serviceId} petService={petService} />
                            )
                        })
                    }
                </div>
                <button onClick={() => navigate('/services')} className='btn btn-primary block mx-auto mt-12 lg:w-1/4 h-15 text-xl bg-[#f8721f] border-0'>See All Services</button>
            </div>

            {/* Care Tips */}
            <section className='mt-25'>
                <CareAndVets />
            </section>

            {/* Expert Vets */}
            <div className='mt-25'>
                <ExpertVets />
            </div>
        </div>
    );
};

export default Home;