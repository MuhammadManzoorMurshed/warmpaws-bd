import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { RxEyeOpen } from 'react-icons/rx';
import { GoEyeClosed } from 'react-icons/go';

const Login = () => {
    const { signIn, signInWithGoogle } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const location = useLocation();
    const navigateTo = useNavigate();
    const from = location.state?.prevPath || '/';

    console.log("Location:", location);
    console.log("Previous Path:", from);

    const handleLogin = (e) => {
        e.preventDefault();

        const form = e.target;
        const { email, pass } = form;
        const userEmail = email.value;
        const userPassword = pass.value;

        console.log(userEmail, userPassword);

        signIn(userEmail, userPassword)
            .then(userCredential => {
                toast.success("Successfully Logged in!");

                const user = userCredential.user;

                console.log("User signed in: ", user);
                navigateTo(from, { replace: true });
            })
            .catch(error => {
                toast.error("Failed to log in. Please check your credentials and try again.");
                console.error("Error signing in:", error);
            })
    }

    const handleSignInWithGoogle = () => {
        signInWithGoogle()
            .then(result => {
                const user = result.user;
                toast.success("Successfully Logged in with Google!");
                navigateTo(from, { replace: true });
            })
            .catch(error => {
                toast.error("Failed to log in with Google.");
                console.error("Error signing in with Google:", error);
            })
    }

    const handleForgotPassword = () => {
        const emailInput = document.getElementById('email');
        const email = emailInput ? emailInput.value : '';

        navigateTo(
            '/authentication/forgot-password',
            { state: email }
        );
    }

    return (
        <div className='card'>
            <div className='card-body'>
                <form onSubmit={handleLogin} className="w-full md:w-8/12 xl:w-1/2 mx-auto">
                    <fieldset className="fieldset">
                        {/* Email */}
                        <label className="label font-fredoka font-semibold text-lg mt-2" htmlFor='email'>Email</label>
                        <input type="email" className="input w-full" id='email' name='email' placeholder="@ Email here" />

                        {/* Password */}
                        <div>
                            <label className="label font-fredoka font-semibold text-lg mt-2" htmlFor='pass'>Password</label>

                            <div className='relative'>
                                <input type={showPassword ? "text" : "password"} className="input w-full" id='pass' name='pass' placeholder="@ Password here" />
                                {
                                    showPassword ?
                                        <RxEyeOpen onClick={() => setShowPassword(false)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer w-4 h-4" />
                                        :
                                        <GoEyeClosed onClick={() => setShowPassword(true)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer w-4 h-4" />
                                }
                            </div>
                        </div>

                        {/* Forgot Password */}
                        <div onClick={handleForgotPassword}><a className="link link-hover">Forgot password?</a></div>

                        {/* Register Button */}
                        <button className="btn btn-neutral mt-4 font-fredoka font-semibold text-2xl py-6 bg-[#f8721f] border-0 transform hover:scale-y-105 transition-transform duration-300">Login</button>
                    </fieldset>
                </form>

                <div className='text-center font-semibold text-base mt-6'>
                    <span>Don't have an account?</span>
                    <span> Click to <Link to={'/authentication/register'} className='inline-block font-bold text-blue-500 transform hover:text-[#f8721f] transition-transform duration-300'>register</Link></span>
                </div>

                <button onClick={() => handleSignInWithGoogle()} className="btn mt-6 w-1/4 mx-auto bg-white text-black border-[#e5e5e5] transform hover:scale-105 transition-transform duration-300">
                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                    Login with Google
                </button>
            </div>
        </div>
    );
};

export default Login;