import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import DemoUserBadge from '../Components/DemoUserBadge/DemoUserBadge';
import { getPageTitle } from '../Routes/pageTitles';

const RootLayout = () => {
    const location = useLocation();

    useEffect(() => {
        document.title = getPageTitle(location.pathname);
    }, [location.pathname]);

    return (
        <div className="bg-base-100 text-base-content min-h-screen">
            <Navbar />
            <Outlet />
            <Footer />
            <DemoUserBadge />
        </div>
    );
};

export default RootLayout;
