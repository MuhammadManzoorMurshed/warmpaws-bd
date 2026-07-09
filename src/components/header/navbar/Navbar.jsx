import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { CgProfile } from 'react-icons/cg';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import './../../../index.css'
import logo from './../../../assets/logo.png'
import { useAuth } from '../../../hooks/useAuth';
import toast from 'react-hot-toast';
import { HiUserAdd } from 'react-icons/hi';
import { HiArrowRightOnRectangle } from 'react-icons/hi2';

const Navbar = () => {
    const location = useLocation();
    const { user, logOut } = useAuth();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const navigateTo = useNavigate();

    const authentication = location.pathname === '/authentication' ? 'auth' : location.pathname === '/authentication/register' ? 'register' : location.pathname === '/authentication/login' ? 'login' : ''

    const links = <>
        <li>
            <NavLink
                to='/'
                className={
                    ({ isActive }) => (isActive ? "active" : "navlink")
                }
            >Home</NavLink>
        </li>
        <li>
            <NavLink
                to='/services'
                className={
                    ({ isActive }) => (isActive ? "active" : "navlink")
                }
            >Services</NavLink>
        </li>
        <li>
            <NavLink
                to='/contact-us'
                className={
                    ({ isActive }) => (isActive ? "active" : "navlink")
                }
            >Contact Us</NavLink>
        </li>
        <li>
            <NavLink
                to='/my-profile'
                className={
                    ({ isActive }) => (isActive ? "active" : "navlink")
                }
            >My Profile</NavLink>
        </li>
    </>;

    const handleLogout = () => {
        logOut()
            .then(() => {
                console.log("User signed out successfully");
                toast.success("Successfully Logged out!");
            })
            .catch((error) => {
                console.error("Error signing out: ", error);
            })
    }


    return (
        <>
            <div className="navbar text-white">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-base text-black">
                            {
                                links
                            }
                        </ul>
                    </div>
                    <div className='flex items-center'>
                        <motion.img
                            initial={{ opacity: 0, rotate: -180, scale: 0.8 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            whileHover={{ rotate: 360, scale: 1.15 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 12,
                                mass: 0.8,
                                rotate: { duration: 0.6, ease: "easeOut" }
                            }}
                            className='w-8 md:w-10 lg:w-12 xl:w-14 h-8 md:h-10 lg:h-12 xl:h-14 cursor-pointer' src={logo} alt="WarmPaws Logo" />
                        <div className='flex flex-col justify-center items-center w-auto cursor-pointer'>
                            <a className="text-xl md:text-2xl lg:text-3xl xl:text-4xl px-3 font-fredoka font-black">War<span className='text-[#f8721f]'>mP</span>aws</a>
                            <p className='border-2 rounded-full border-[#f8721f] w-8/10 text-xs xl:w-9/10 lg:text-sm xl:text-base text-center'>Pet Care & Shop</p>
                        </div>
                    </div>

                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 text-base">
                        {
                            links
                        }
                    </ul>
                </div>
                <div className="navbar-end">
                    <div>
                        {
                            user ? <Link onClick={handleLogout} to={'/authentication/login'} className="btn btn-merge bg-transparent rounded-full border-white border-2 text-[18px] font-normal text-[#f8721f]"><span>Logout</span></Link> : (
                                authentication === 'auth' || authentication === 'register' ? <Link to={'/authentication/login'} className="btn btn-merge bg-transparent rounded-full border-white border-2 text-[18px] font-normal text-[#f8721f]">
                                    <span className='block md:hidden'><HiArrowRightOnRectangle /></span>
                                    <span className='hidden md:block'>Login</span>
                                </Link> : authentication === 'login' ? <Link to={'/authentication/register'} className="btn btn-merge bg-transparent rounded-full border-white border-2 text-[18px] font-normal text-[#f8721f]">
                                    <span className='block md:hidden'><HiUserAdd /></span>
                                    <span className='hidden md:block'>Register</span>
                                </Link> :
                                    <Link to={'/authentication/register'} className="btn btn-merge bg-transparent rounded-full border-white border-2 text-[18px] font-normal text-[#f8721f]">
                                        <span className='hidden md:block'>Register</span>
                                        <span className='block md:hidden'><HiUserAdd /></span>

                                        <span className='vertical-bar text-white font-black'>|</span>

                                        <span className='hidden md:block'>Login</span>
                                        <span className='block md:hidden'><HiArrowRightOnRectangle /></span>
                                        </Link>
                            )
                        }
                    </div>
                    <div>
                        {
                            user ?
                                <img onMouseOver={() => setShowProfileMenu(true)} src={user.photoURL} className='text-[#f8721f] rounded-full border-2 border-[#f8721f] ml-4 w-10 h-10 cursor-pointer hover:text-white hover:scale-110 transition-transform duration-100 ease-in hover:bg-[#f8721f] hover:rounded-full' />
                                :
                                <CgProfile className='text-[#f8721f] ml-4 w-10 h-10 cursor-pointer hover:text-white hover:scale-110 transition-transform duration-100 ease-in hover:bg-[#f8721f] hover:rounded-full' />
                        }

                        <AnimatePresence>
                        {
                            showProfileMenu && user && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: -15, originX: 0.9, originY: 0 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: -15 }}
                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                    onMouseLeave={() => setShowProfileMenu(false)}
                                    className='absolute right-2 top-16 bg-white text-black rounded shadow-lg p-4 z-10'
                                >
                                    <img src={user.photoURL} alt="Profile" className='w-16 h-16 rounded-full object-cover mb-2 mx-auto' />
                                    <p className='font-fredoka font-medium text-2xl mb-2'>{user.displayName}</p>
                                    <p className='text-sm mb-4'>{user.email}</p>
                                    <button onClick={() => navigateTo('/my-profile')} className='btn bg-transparent rounded-full border-gray-300 border-2 text-sm font-normal text-[#f8721f] w-full'><span>Show My Profile</span></button>
                                </motion.div>
                            )
                        }
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;