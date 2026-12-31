/* eslint-disable react-refresh/only-export-components */
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { createContext, useEffect, useState } from 'react';
import auth from '../Firebase/firebase.config';
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';

const MAX_ROLE_RETRIES = 3;

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [role, setRole] = useState(null);
    const [userStatus, setUserStatus] = useState(null);
    const [fetchedEmail, setFetchedEmail] = useState(null);
    const [roleError, setRoleError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);
    const [toastTheme, setToastTheme] = useState(() => localStorage.getItem('theme') === 'dark' ? 'dark' : 'light');

    useEffect(() => {
        const sync = () => setToastTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
        const observer = new MutationObserver(sync);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        return () => observer.disconnect();
    }, []);

    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const signIn = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    const googleSignIn = () => {
        setLoading(true);
        const provider = new GoogleAuthProvider();
        return signInWithPopup(auth, provider);
    };

    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            if (!currentUser?.email) {
                setRole(null);
                setUserStatus(null);
                setFetchedEmail(null);
            }
            setRoleError(false);
            setRetryCount(0);
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!user?.email) return;
        let isActive = true;
        axios.get(`${import.meta.env.VITE_LOCALHOST_URL || import.meta.env.VITE_API_URL}/users/role/${user.email}`, { timeout: 15000 })
            .then(res => {
                if (!isActive) return;
                setRoleError(false);
                if (res.data?.status === 'blocked') {
                    setRole(null);
                    setUserStatus('blocked');
                    signOut(auth);
                    toast.error('Your account has been blocked. Please contact support.');
                    return;
                }
                setRole(res.data?.role || 'donor');
                setUserStatus(res.data?.status || 'active');
            })
            .catch(err => {
                if (!isActive) return;
                console.log(err);
                setRole(null);
                setUserStatus(null);
                setRoleError(true);
            })
            .finally(() => {
                if (isActive) setFetchedEmail(user.email);
            });
        return () => { isActive = false; };
    }, [user?.email, retryCount]);

    const retryRoleFetch = () => {
        if (!user?.email || retryCount >= MAX_ROLE_RETRIES) return;
        setRoleError(false);
        setFetchedEmail(null);
        setRetryCount(prev => prev + 1);
    };

    const roleLoading = Boolean(user?.email && fetchedEmail !== user.email);
    const canRetryRole = retryCount < MAX_ROLE_RETRIES;

    const authInfo = {
        user, loading, createUser, signIn, logOut, googleSignIn,
        role, roleLoading, roleError, userStatus, canRetryRole, retryRoleFetch, setUser
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
            <ToastContainer position="top-right" autoClose={3000} pauseOnHover theme={toastTheme} />
        </AuthContext.Provider>
    );
};

export default AuthProvider;