import { Link } from 'react-router';
import { UserRoundPlus, Users, ArrowUpRight } from 'lucide-react';
import RecentRequestsList from '../utils/RecentRequestsList';
import RecentUsersList from '../utils/RecentUsersList';

const AdminRecentActivities = ({ recentRequests, recentUsers, loading }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      <div className="bg-base-200 border border-base-300 rounded-2xl p-3 sm:p-5 shadow-xs flex flex-col justify-between min-w-0">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-base-300">
            <h3 className="font-bold text-sm sm:text-base text-base-content flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-red-500/10 text-red-600 flex items-center justify-center shrink-0">
                <UserRoundPlus size={14} />
              </div>
              <span className="break-words">Recent Blood Requests</span>
            </h3>
            <Link
              to="/dashboard/allRequest"
              className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1 hover:underline shrink-0"
            >
              <span>View All</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
          <RecentRequestsList recentRequests={recentRequests} loading={loading} />
        </div>
      </div>

      <div className="bg-base-200 border border-base-300 rounded-2xl p-3 sm:p-5 shadow-xs flex flex-col justify-between min-w-0">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-base-300">
            <h3 className="font-bold text-sm sm:text-base text-base-content flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-red-500/10 text-red-600 flex items-center justify-center shrink-0">
                <Users size={14} />
              </div>
              <span className="break-words">Recent Registered Users</span>
            </h3>
            <Link
              to="/dashboard/all-users"
              className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1 hover:underline shrink-0"
            >
              <span>Manage Users</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
          <RecentUsersList recentUsers={recentUsers} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default AdminRecentActivities;
