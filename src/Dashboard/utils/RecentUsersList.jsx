const getUserBadge = (status) =>
  status === 'active'
    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
    : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';

const RecentUsersList = ({ recentUsers, loading }) => {
  if (loading) {
    return (
      <div className="py-8 flex justify-center">
        <span className="loading loading-spinner text-red-600"></span>
      </div>
    );
  }

  if (!recentUsers.length) {
    return (
      <div className="text-center py-6 text-xs font-semibold text-base-content/60">
        No recent users
      </div>
    );
  }

  return (
    <>
      <div className="hidden sm:block rounded-xl border border-base-300 bg-base-100 overflow-hidden">
        <table className="table table-sm w-full">
          <thead>
            <tr className="bg-base-200/60 text-[11px] font-bold uppercase text-base-content/60 border-b border-base-300">
              <th className="py-2.5 px-3">Name</th>
              <th className="py-2.5 px-3">Role</th>
              <th className="py-2.5 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-300 text-xs">
            {recentUsers.map((user) => (
              <tr key={user._id} className="hover:bg-base-200/50 transition-colors">
                <td className="py-2.5 px-3 font-semibold text-base-content break-words">{user.name}</td>
                <td className="py-2.5 px-3">
                  <span className="badge badge-xs badge-ghost font-semibold capitalize whitespace-nowrap">{user.role}</span>
                </td>
                <td className="py-2.5 px-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize whitespace-nowrap ${getUserBadge(user.status)}`}>
                    {user.status || 'active'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sm:hidden space-y-2">
        {recentUsers.map((user) => (
          <div key={user._id} className="bg-base-100 border border-base-300 rounded-xl p-2.5 space-y-1.5 min-w-0">
            <p className="text-xs font-bold text-base-content break-words leading-snug">{user.name}</p>
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="badge badge-xs badge-ghost font-semibold capitalize whitespace-nowrap">{user.role}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize whitespace-nowrap ${getUserBadge(user.status)}`}>
                {user.status || 'active'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default RecentUsersList;
