import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { RxEyeOpen } from 'react-icons/rx';
import { GoEyeClosed } from 'react-icons/go';

const Register = () => {
    const navigateTo = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const { signUp, updateUserProfile } = useAuth();
    const [errors, setErrors] = useState({ check: "", password: "", confirmPassword: "" });

    const handleRegister = (e) => {
        e.preventDefault();

        const form = e.target;
        const firstName = form.fname.value;
        const lastName = form.lname.value;
        const photoURL = form.photo.value;
        const email = form.email.value;
        const password = form.pass.value;
        const confirmPassword = form.conpass.value;
        const isChecked = form.check.checked;
        const fullName = firstName + ' ' + lastName;

        console.log(firstName, lastName, email, password, confirmPassword, isChecked);

        if (!isChecked) {
            setErrors(prevErrors => ({ ...prevErrors, check: "Your must accept our terms & conditions" }));
            return;
        } else {
            setErrors(prevErrors => ({ ...prevErrors, check: "" }));
        }

        if (password.length < 6) {
            setErrors(prevErrors => ({ ...prevErrors, password: "Password must be 6 characters" }));
            return;
        } else {
            setErrors(prevErrors => ({ ...prevErrors, password: "" }));
        }

        if (password === confirmPassword && /^(?=.*[A-Z])(?=.*[a-z].{6,})$/.test(password)) {
            setErrors(prevErrors => ({ ...prevErrors, confirmPassword: "" }));

            signUp(email, password)
                .then(userCredential => {
                    console.log("User registered:", userCredential);
                    toast.success('Successfully created!');
                    updateUserProfile({ displayName: fullName, photoURL: photoURL });
                    navigateTo('/');
                })
                .catch(error => {
                    toast.error("Failed to register. Please try again.");
                    console.error("Error registering user:", error);
                });
        } else {
            toast.error("Password validation failed. Please check the requirements.");
            setErrors(prevErrors => ({ ...prevErrors, confirmPassword: "Your password didn't match" }));
        }
    }

    const handlePassword = (e) => {
        const password = e.target.value;
        let errorMessages = "";

        if (password.length < 6) {
            errorMessages = "Password must be 6 characters. ";
        } else if (!password.match(/^(?=.*[A-Z]).+$/)) {
            errorMessages = "Password must contain at least one uppercase letter. ";
        } else if (!/(?=.*[a-z])/.test(password)) {
            errorMessages = "Password must contain at least one lowercase letter. ";
        } else {
            errorMessages = "";
        }

        setErrors(prevErrors => ({ ...prevErrors, password: errorMessages }));
    }

    const handleConfirmPassword = (e) => {
        const confirmPassword = e.target.value;
        const password = e.target.form.pass.value;

        if (confirmPassword === password) {
            setErrors(prevErrors => ({ ...prevErrors, confirmPassword: "" }));
        } else {
            setErrors(prevErrors => ({ ...prevErrors, confirmPassword: "Your password didn't match" }));
        }
    }

    return (
        <div className='card'>
            <div className='card-body'>
                <form onSubmit={handleRegister} className="w-full md:w-8/12 xl:w-1/2 mx-auto">
                    <fieldset className="fieldset">
                        {/* First Name */}
                        <label className="label font-fredoka font-semibold text-lg" htmlFor="fname">First Name</label>
                        <input type="text" className="input w-full" id='fname' name='fname' placeholder="@ First name here" />

                        {/* Last Name */}
                        <label className="label font-fredoka font-semibold text-lg mt-2" htmlFor='lname'>Last Name</label>
                        <input type="text" className="input w-full" id='lname' name='lname' placeholder="@ Last name here" />

                        {/* Profile Photo */}
                        <label className="label font-fredoka font-semibold text-lg mt-2" htmlFor='photo'>Profile Photo</label>
                        <input type="text" className="input w-full" id='photo' name='photo' placeholder="@ Profile photo URL here" />

                        {/* Email */}
                        <label className="label font-fredoka font-semibold text-lg mt-2" htmlFor='email'>Email</label>
                        <input type="email" className="input w-full" id='email' name='email' placeholder="@ Email here" />

                        {/* Password */}
                        <div className=''>
                            <label className="label font-fredoka font-semibold text-lg mt-2" htmlFor='pass'>Password</label>

                            <div className='relative'>
                                <input onBlur={handlePassword} type={showPassword ? "password" : "text"} className="input w-full" id='pass' name='pass' placeholder="@ Password here" />

                                {
                                    showPassword ?
                                        <RxEyeOpen onClick={() => setShowPassword(false)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer w-4 h-4" />
                                        :
                                        <GoEyeClosed onClick={() => setShowPassword(true)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer w-4 h-4" />
                                }
                            </div>
                            {errors.password && <p className='text-red-500 text-sm'>{errors.password}</p>}
                        </div>

                        {/*Confirm Password */}
                        <div>
                            <label className="label font-fredoka font-semibold text-lg mt-2" htmlFor='conpass'>Confirm Password</label>

                            <div className='relative'>
                                <input onBlur={handleConfirmPassword} type={showConfirmPassword ? "text" : "password"} className="input w-full" id='conpass' name='conpass' placeholder="@ Password here" />
                                
                                {
                                    showConfirmPassword ?
                                        <RxEyeOpen onClick={() => setShowConfirmPassword(false)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer w-4 h-4" />
                                        :
                                        <GoEyeClosed onClick={() => setShowConfirmPassword(true)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer w-4 h-4" />
                                }
                            </div>
                            {errors.confirmPassword && <p className='text-red-500 text-sm'>{errors.confirmPassword}</p>}
                        </div>

                        <div>
                            <label className="label mt-2" htmlFor='check'>
                                <input type="checkbox" className="checkbox" id='check' name='check' />
                                Accept our terms & conditions
                            </label>
                            {errors.check && <p className='text-red-500 text-sm'>{errors.check}</p>}
                        </div>

                        {/* Register Button */}
                        <button className="btn btn-neutral mt-4 font-fredoka font-semibold text-2xl py-6 bg-[#f8721f] border-0 transform hover:scale-y-105 transition-transform duration-300">Register</button>
                    </fieldset>
                </form>
                <div className='text-center font-semibold text-base mt-6'>
                    <span>Already Registered?</span>
                    <span> Click to <Link to={'/authentication/login'} className='font-bold text-blue-500 transform hover:text-[#f8721f] transition-transform duration-300'>login</Link></span>
                </div>
            </div>
        </div>
    );
};

export default Register;