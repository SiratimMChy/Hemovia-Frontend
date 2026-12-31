import { useContext } from 'react';
import { Link, Navigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const PrivateRoute = ({ children }) => {
    const { user, loading, role, roleLoading, roleError, userStatus, canRetryRole, retryRoleFetch } = useContext(AuthContext);

    if (loading || roleLoading) {
        return <div className="grid place-items-center min-h-screen bg-base-100"><span className="loading loading-spinner loading-xl text-red-600"></span></div>;
    }

    if (!user || userStatus === 'blocked') {
        return <Navigate to="/login" replace />;
    }

    if (roleError || !role) {
        return (
            <div className="min-h-screen bg-base-100 grid place-items-center p-4">
                <div className="bg-base-200 border border-base-300 rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-md">
                    <h2 className="text-lg font-bold text-base-content">Unable to Verify Account</h2>
                    <p className="text-xs sm:text-sm text-base-content/70">
                        {canRetryRole
                            ? 'Could not load your account role right now. Please try again.'
                            : 'Multiple attempts failed. Please return home or try again later.'}
                    </p>
                    <div className="flex gap-2 justify-center">
                        {canRetryRole && (
                            <button type="button" onClick={retryRoleFetch} className="btn btn-sm bg-red-600 hover:bg-red-700 text-white border-0 rounded-lg">Retry</button>
                        )}
                        <Link to="/" className="btn btn-sm btn-outline border-base-300 rounded-lg">Home</Link>
                    </div>
                </div>
            </div>
        );
    }

    return children;
};

export default PrivateRoute;