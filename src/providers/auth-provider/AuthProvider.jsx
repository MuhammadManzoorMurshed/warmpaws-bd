import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import AuthContext from '../../contexts/auth-context.jsx/AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase/firebase.config';

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const signUp = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const updateUserProfile = (profile) => {
        return updateProfile(auth.currentUser, profile);
    }

    const signIn = (email, password) => {
        setLoading(true);

        return signInWithEmailAndPassword(auth, email, password);
    }

    const signInWithGoogle = () => {
        setLoading(true);

        return signInWithPopup(auth, provider);
    }

    onAuthStateChanged(auth, (currentUser) => {
        if(currentUser) {
            console.log('User is signed in');
            setUser(currentUser);
            setLoading(false);
        } else {
            console.log('User is signed out');
            setUser(null);
            setLoading(false);
        }
    })

    const logOut = () => {
        return signOut(auth);
    }

    const resetPassword = (email) => {
        return sendPasswordResetEmail(auth, email);
    }

    const userInfo = {
        signUp,
        updateUserProfile,
        signIn,
        loading,
        setLoading,
        user,
        setUser,
        logOut,
        signInWithGoogle,
        resetPassword,
    }

    return (
        <>
            <AuthContext.Provider value={userInfo}>
                {
                    children
                }
            </AuthContext.Provider>
        </>
    );
};

export default AuthProvider;