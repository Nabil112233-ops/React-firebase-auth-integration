import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../../Firebase/firebase.init';
import { useLocation } from 'react-router';

const AuthProvider = ({ children }) => {

    const [cuser, setCuser] = useState(null)
    const [loading, setLoading] = useState(true)
    

    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }
    const signOutUser = () => {
        setLoading(true)
        return signOut(auth)
    }

    //UseEffect
    useEffect(() => {
        //Mount or set the observer
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            console.log('current user in auth change', user)
            setCuser(user)
            setLoading(false)
        })
        //Clear the observer on unmount
        return () => {
            unsubscribe();
        }
    }, [])

    //get current user info
    onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log('inside observer if', user)
        }
        else {
            console.log('inside observer', user)
        }
    })


    const authInfo = {
        cuser,
        loading,
        createUser,
        signInUser,
        signOutUser
    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;