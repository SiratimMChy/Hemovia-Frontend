import { NavLink } from 'react-router';
import { Home, Droplet, Building2, Info, HeartHandshake } from 'lucide-react';

const NavbarNavLinks = ({ user, isMobile = false, onLinkClick }) => {
    const desktopLinkClass = ({ isActive }) =>
        'font-bold text-lg leading-none ' +
        (isActive
            ? 'bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent'
            : 'text-base-content hover:text-red-500');

    const mobileLinkClass = ({ isActive }) =>
        'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ' +
        (isActive
            ? 'bg-red-500/10 text-red-600 dark:text-red-400'
            : 'text-base-content/80 hover:bg-base-200 hover:text-red-600 dark:hover:text-red-400');

    const items = [
        { to: '/', label: 'Home', Icon: Home },
        { to: '/donation-requests', label: 'Donation Requests', Icon: Droplet },
        { to: '/center', label: 'Donation Centers', Icon: Building2 },
        { to: '/about', label: 'About', Icon: Info },
        ...(user ? [{ to: '/donate', label: 'Donate Now', Icon: HeartHandshake }] : []),
    ];

    if (isMobile) {
        return (
            <div className="flex flex-col gap-1">
                {items.map(({ to, label, Icon }) => (
                    <NavLink key={to} to={to} onClick={onLinkClick} className={mobileLinkClass}>
                        <Icon size={16} className="shrink-0" />
                        <span className="truncate">{label}</span>
                    </NavLink>
                ))}
            </div>
        );
    }

    return (
        <>
            {items.map(({ to, label }) => (
                <NavLink key={to} to={to} className={desktopLinkClass}>
                    {label}
                </NavLink>
            ))}
        </>
    );
};

export default NavbarNavLinks;
