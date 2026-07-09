import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const MyProfile = () => {
    const { user, updateUserProfile } = useAuth();
    const [updateMode, setUpdateMode] = useState(false);

    const handleUpdateProfile = (e) => {
        console.log("Updating profile...");
        
        e.preventDefault();
        const form = e.target;
        const firstName = form.fname.value;
        const lastName = form.lname.value;
        const photoURL = form.photo.value;
        const fullName = firstName + ' ' + lastName;

        updateUserProfile({ displayName: fullName, photoURL: photoURL })
            .then(() => {
                console.log("Profile updated successfully");
                toast.success("Profile updated successfully!");
                setUpdateMode(false);
            })
            .catch(error => {
                console.error("Error updating profile:", error);
            });
    }

    return (
        <div className='w-8/12 md:w-1/2 mx-auto mt-25 overflow-hidden'>
            <img className='mx-auto rounded-full w-75 h-75 object-cover mb-15' src={user?.photoURL || 'default-avatar.png'} alt="Profile" />
            <AnimatePresence mode="wait">
                {!updateMode ? (
                    <motion.div
                        key="view"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        transition={{ duration: 0.25 }}
                        className='space-y-4'
                    >
                        <div className='space-y-2'>
                            <h2 className='font-semibold text-lg'>Full Name</h2>
                            <p className='font-medium bg-gray-100 p-4 rounded-md'>{user?.displayName || 'Guest User'}</p>
                        </div>
                        <div className='space-y-2'>
                            <h2 className='font-semibold text-lg'>Email</h2>
                            <p className='font-medium bg-gray-100 p-4 rounded-md'>{user?.email || 'No email available'}</p>
                        </div>
                        <button onClick={() => setUpdateMode(true)} className='bg-[#f8721f] hover:bg-[#e56b1a] transform hover:scale-105 transition-transform duration-300 text-white font-bold py-3 px-6 mt-15 rounded block mx-auto'>Update Profile</button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="edit"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.25 }}
                    >
                        <form onSubmit={handleUpdateProfile} className='flex flex-col space-y-4' action="">
                            <div className='flex flex-col space-y-2'>
                                <label className='font-semibold text-lg' htmlFor="fname">First Name</label>
                                <input className='font-medium bg-gray-100 p-4 rounded-md' type="text" id='fname' name='fname' placeholder="@ First name here" />
                            </div>

                            <div className='flex flex-col space-y-2'>
                                <label className='font-semibold text-lg' htmlFor='lname'>Last Name</label>
                                <input className='font-medium bg-gray-100 p-4 rounded-md' type="text" id='lname' name='lname' placeholder="@ Last name here" />
                            </div>

                            <div className='flex flex-col space-y-2'>
                                <label className='font-semibold text-lg' htmlFor='photo'>Profile Photo</label>
                                <input className='font-medium bg-gray-100 p-4 rounded-md' type="text" id='photo' name='photo' placeholder="@ Profile photo URL here" />
                            </div>
                            <button className='bg-[#f8721f] hover:bg-[#e56b1a] transform hover:scale-105 transition-transform duration-300 text-white font-bold py-3 px-6 mt-15 rounded block mx-auto'>Save Changes</button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MyProfile;