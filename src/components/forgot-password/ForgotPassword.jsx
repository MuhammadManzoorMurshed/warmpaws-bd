import React, { use, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { Link, redirect, useLocation } from 'react-router-dom';

const ForgotPassword = () => {
    const {resetPassword} = useAuth();
    const [sent, setSent] = useState(false);
    const location = useLocation();
    const emailFromState = location.state || '';

    const handleResetPassword = (e) => {
        e.preventDefault();

        const form = e.target;
        const email = form.email.value;

        resetPassword(email)
            .then(() => {
                toast.success("Password reset email sent!");
                setSent(true);
                form.reset();
                window.open('https://mail.google.com/mail/u/0/#inbox', '_blank');
            })
            .catch(error => {
                toast.error("Failed to send password reset email.");
                console.error("Error resetting password:", error);
            })
    }

    return (
        <div className='card'>
            <div className='card-body w-1/2 mx-auto'>
                {
                    sent ? (
                        <div className='text-center text-[#f8721f] mb-6'>
                            <p className='text-lg font-medium'>A password reset email has been sent to your email address. Please check your inbox and follow the instructions to reset your password.</p>
                        </div>
                    ) : null
                }
                <form onSubmit={handleResetPassword} className="">
                    <fieldset className="fieldset">
                        {/* Email */}
                        <label className="label font-fredoka font-semibold text-lg mt-2" htmlFor='email'>Email</label>
                        <input type="email" className="input w-full" id='email' name='email' placeholder="@ Email here" defaultValue={emailFromState} />

                        {/* Register Button */}
                        <button type="submit" className="btn btn-neutral mt-4 font-fredoka font-semibold text-2xl py-6 bg-[#f8721f] border-0 transform hover:scale-y-105 transition-transform duration-300">Reset Password</button>
                    </fieldset>
                </form>

                <p className='text-center mt-4'>Remember your password? <Link to='/authentication/login' className='link link-hover font-semibold text-blue-500 transform hover:text-[#f8721f] transition-transform duration-300'>Login here</Link></p>
            </div>
        </div>
    );
};

export default ForgotPassword;