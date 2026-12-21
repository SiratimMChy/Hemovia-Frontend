import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import DemoUserBadge from '../Components/DemoUserBadge/DemoUserBadge';
import { getPageTitle } from '../Routes/pageTitles';

const RootLayout = () => {
    const location = useLocation();
    const pathname = location.pathname.toLowerCase();
    const isAuthPage = pathname === '/login' || pathname === '/signup' || pathname.startsWith('/forgetpassword');

    useEffect(() => {
        document.title = getPageTitle(location.pathname);
    }, [location.pathname]);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }, []);

    return (
        <div className="bg-base-100 text-base-content min-h-screen">
            {!isAuthPage && <Navbar />}
            <Outlet />
            {!isAuthPage && <Footer />}
            <DemoUserBadge />
        </div>
    );
};

export default RootLayout;
