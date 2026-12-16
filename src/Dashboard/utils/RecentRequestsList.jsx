const getStatusBadge = (status) => {
  switch (status) {
    case 'done':
      return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
    case 'inprogress':
      return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
    case 'pending':
      return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    default:
      return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
  }
};

const RecentRequestsList = ({ recentRequests, loading }) => {
  if (loading) {
    return (
      <div className="py-8 flex justify-center">
        <span className="loading loading-spinner text-red-600"></span>
      </div>
    );
  }

  if (!recentRequests.length) {
    return (
      <div className="text-center py-6 text-xs font-semibold text-base-content/60">
        No recent donation requests
      </div>
    );
  }

  return (
    <>
      <div className="hidden sm:block rounded-xl border border-base-300 bg-base-100 overflow-hidden">
        <table className="table table-sm w-full">
          <thead>
            <tr className="bg-base-200/60 text-[11px] font-bold uppercase text-base-content/60 border-b border-base-300">
              <th className="py-2.5 px-3">Recipient</th>
              <th className="py-2.5 px-3">Blood</th>
              <th className="py-2.5 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-300 text-xs">
            {recentRequests.map((request) => (
              <tr key={request._id} className="hover:bg-base-200/50 transition-colors">
                <td className="py-2.5 px-3 font-semibold text-base-content break-words">{request.recipientName}</td>
                <td className="py-2.5 px-3">
                  <span className="badge badge-xs bg-red-600 text-white font-bold whitespace-nowrap">{request.bloodGroup}</span>
                </td>
                <td className="py-2.5 px-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize whitespace-nowrap ${getStatusBadge(request.donation_status)}`}>
                    {request.donation_status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sm:hidden space-y-2">
        {recentRequests.map((request) => (
          <div key={request._id} className="bg-base-100 border border-base-300 rounded-xl p-2.5 space-y-1.5 min-w-0">
            <p className="text-xs font-bold text-base-content break-words leading-snug">{request.recipientName}</p>
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="badge badge-xs bg-red-600 text-white font-bold whitespace-nowrap">{request.bloodGroup}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize whitespace-nowrap ${getStatusBadge(request.donation_status)}`}>
                {request.donation_status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default RecentRequestsList;
