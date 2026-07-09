import React from 'react';
import notFoundImage from './../../assets/not-found.jpg';
import { useNavigate } from 'react-router-dom';

const NotFound = ({message}) => {
    const navigate = useNavigate();
    return (
        <div className='flex flex-col justify-center items-center h-screen'>
            <h3 className='font-fredoka font-medium text-4xl'>Opps! {message}.</h3>
            <img className='w-1/3 h-auto' src={notFoundImage} alt="" />
            <button onClick={() => navigate(-1)} className='btn bg-[#f8721f25] text-[#f8721f] text-xl w-50 h-12'>Go Back</button>
        </div>
    );
};

export default NotFound;