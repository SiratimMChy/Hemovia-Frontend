const STATIC_TITLES = {
    '/': 'Home | Hemovia',
    '/login': 'Login | Hemovia',
    '/signup': 'Register | Hemovia',
    '/forgetpassword': 'Reset Password | Hemovia',
    '/donate': 'Donate Fund | Hemovia',
    '/payment-success': 'Donation Successful | Hemovia',
    '/payment-cancelled': 'Donation Cancelled | Hemovia',
    '/donation-requests': 'Donation Requests | Hemovia',
    '/search': 'Search Donors | Hemovia',
    '/bloodcom': 'Blood Compatibility | Hemovia',
    '/faq': 'FAQ | Hemovia',
    '/center': 'Donation Centers | Hemovia',
    '/about': 'About Us | Hemovia',
    '/privacy-policy': 'Privacy Policy | Hemovia',
    '/terms-of-service': 'Terms of Service | Hemovia',
    '/dashboard/admindashboard': 'Admin Dashboard | Hemovia',
    '/dashboard/volunteerdashboard': 'Volunteer Dashboard | Hemovia',
    '/dashboard/donordashboard': 'Donor Dashboard | Hemovia',
    '/dashboard/profile': 'My Profile | Hemovia',
    '/dashboard/addrequest': 'Add Request | Hemovia',
    '/dashboard/myrequest': 'My Requests | Hemovia',
    '/dashboard/allrequest': 'All Requests | Hemovia',
    '/dashboard/all-users': 'All Users | Hemovia'
};

export const getPageTitle = (pathname) => {
    const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
    if (STATIC_TITLES[normalized]) return STATIC_TITLES[normalized];
    if (normalized.startsWith('/forgetpassword/')) return 'Reset Password | Hemovia';
    if (normalized.startsWith('/center/')) return 'Center Details | Hemovia';
    if (normalized.startsWith('/request/') || normalized.startsWith('/dashboard/view-request/')) {
        return 'Request Details | Hemovia';
    }
    if (normalized.startsWith('/dashboard/edit-request/')) return 'Edit Request | Hemovia';
    return 'Hemovia';
};
