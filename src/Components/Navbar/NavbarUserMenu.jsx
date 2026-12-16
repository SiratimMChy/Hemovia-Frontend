import { Link } from 'react-router';
import { LayoutDashboard, User, LogOut } from 'lucide-react';

const NavbarUserMenu = ({ user, handleSignOut, getDashboardPath }) => {
    const closeMenu = () => document.activeElement?.blur();

    if (!user) {
        return (
            <Link
                to="/login"
                className="btn bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white border-none shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 rounded-lg font-bold px-6"
            >
                Login
            </Link>
        );
    }

    const displayName = user?.displayName || user?.name || 'User';
    const avatarSrc = user?.photoURL || user?.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=dc2626&color=fff&size=150`;
    const handleImgError = (e) => {
        e.target.onerror = null;
        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=dc2626&color=fff&size=150`;
    };

    return (
        <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar hover:scale-110 transition-transform duration-200">
                <div className="w-10 rounded-full ring-2 ring-red-500 ring-offset-base-100 ring-offset-2 hover:ring-4 transition-all duration-300">
                    <img alt="User Avatar" src={avatarSrc} referrerPolicy="no-referrer" onError={handleImgError} />
                </div>
            </div>

            <div
                tabIndex={0}
                className="dropdown-content bg-base-100 rounded-lg z-[1000] mt-3 w-64 max-w-[calc(100vw-1.5rem)] p-2 shadow-2xl border border-base-300"
            >
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-base-200/80 border border-base-300/60 mb-1.5 min-w-0">
                    <img
                        alt={displayName}
                        src={avatarSrc}
                        referrerPolicy="no-referrer"
                        onError={handleImgError}
                        className="w-9 h-9 rounded-full object-cover shrink-0 border border-red-500/30"
                    />
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-base-content truncate leading-tight">{displayName}</p>
                        <p className="text-xs text-base-content/60 truncate mt-0.5">{user?.email}</p>
                    </div>
                </div>

                <div className="flex flex-col gap-0.5">
                    <Link
                        to={getDashboardPath()}
                        onClick={closeMenu}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-base-content/85 hover:bg-base-200 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                        <LayoutDashboard size={16} className="shrink-0" />
                        <span>Dashboard</span>
                    </Link>
                    <Link
                        to="/dashboard/profile"
                        onClick={closeMenu}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-base-content/85 hover:bg-base-200 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                        <User size={16} className="shrink-0" />
                        <span>My Profile</span>
                    </Link>
                </div>

                <div className="border-t border-base-300 my-1.5"></div>

                <button
                    type="button"
                    onClick={() => {
                        closeMenu();
                        handleSignOut();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                    <LogOut size={16} className="shrink-0" />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default NavbarUserMenu;
