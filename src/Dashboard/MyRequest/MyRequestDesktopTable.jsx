import { Link, useNavigate } from 'react-router';
import { Eye, Edit3, Trash2, Check, XCircle } from 'lucide-react';

const MyRequestDesktopTable = ({
    myRequests,
    currentPage,
    page,
    handleStatusChange,
    handleDelete,
    checkDemoRestriction,
    getStatusColor,
    getStatusIcon,
}) => {
    const navigate = useNavigate();

    return (
        <div className="hidden lg:block bg-base-200 border border-base-300 rounded-2xl p-4 sm:p-5 shadow-xs">
            <div className="overflow-x-auto rounded-xl border border-base-300 bg-base-100">
                <table className="table table-sm w-full">
                    <thead>
                        <tr className="bg-base-200/70 text-[11px] font-bold uppercase tracking-wider text-base-content/60 border-b border-base-300">
                            <th className="py-3 px-4">#</th>
                            <th className="py-3 px-4">Recipient</th>
                            <th className="py-3 px-4">Blood</th>
                            <th className="py-3 px-4">Hospital</th>
                            <th className="py-3 px-4">Date</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-base-300 text-xs sm:text-sm">
                        {myRequests.map((request, index) => (
                            <tr key={request._id} className="hover:bg-base-200/50 transition-colors">
                                <td className="py-3 px-4 font-semibold text-base-content/50">
                                    {(currentPage - 1) * page + (index + 1)}
                                </td>
                                <td className="py-3 px-4">
                                    <p className="font-bold text-base-content">{request.recipientName}</p>
                                    <p className="text-xs text-base-content/60">{request.mobile}</p>
                                </td>
                                <td className="py-3 px-4">
                                    <span className="badge badge-sm bg-red-600 text-white font-bold whitespace-nowrap">
                                        {request.bloodGroup}
                                    </span>
                                </td>
                                <td className="py-3 px-4 max-w-[260px]">
                                    <p className="font-semibold text-base-content break-words">{request.hospitalName}</p>
                                    <p className="text-xs text-base-content/60 break-words">{request.fullAddress}</p>
                                </td>
                                <td className="py-3 px-4 font-medium text-base-content/80 whitespace-nowrap">
                                    {request.donationDate}
                                </td>
                                <td className="py-3 px-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-bold capitalize whitespace-nowrap ${getStatusColor(request.donation_status)}`}>
                                        {getStatusIcon(request.donation_status)}
                                        <span>{request.donation_status}</span>
                                    </span>
                                    {request.donation_status === 'canceled' && request.cancelReason && (
                                        <p className="text-[11px] text-base-content/55 mt-1 max-w-[180px] break-words">Reason: {request.cancelReason}</p>
                                    )}
                                </td>
                                <td className="py-3 px-4">
                                    <div className="flex items-center justify-end gap-1.5">
                                        {request.donation_status === 'inprogress' && (
                                            <button
                                                type="button"
                                                onClick={() => handleStatusChange(request._id, 'done')}
                                                className="btn btn-xs btn-square bg-emerald-500/10 hover:bg-emerald-600 text-emerald-600 hover:text-white border border-emerald-500/20 rounded-lg transition-colors"
                                                title="Mark as Done"
                                            >
                                                <Check size={13} />
                                            </button>
                                        )}
                                        {(request.donation_status === 'pending' || request.donation_status === 'inprogress') && (
                                            <button
                                                type="button"
                                                onClick={() => handleStatusChange(request._id, 'canceled')}
                                                className="btn btn-xs btn-square bg-amber-500/10 hover:bg-amber-600 text-amber-600 hover:text-white border border-amber-500/20 rounded-lg transition-colors"
                                                title="Cancel Request"
                                            >
                                                <XCircle size={13} />
                                            </button>
                                        )}
                                        <Link
                                            to={`/dashboard/view-request/${request._id}`}
                                            className="btn btn-xs btn-square btn-ghost border border-base-300 text-base-content/75 hover:text-base-content hover:bg-base-200 rounded-lg"
                                            title="View Details"
                                        >
                                            <Eye size={14} />
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => !checkDemoRestriction() && navigate(`/dashboard/edit-request/${request._id}`, { state: { from: '/dashboard/myRequest' } })}
                                            className="btn btn-xs btn-square bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 dark:from-slate-600 dark:to-slate-700 border-0 text-white rounded-lg"
                                            title="Edit Request"
                                        >
                                            <Edit3 size={13} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(request._id)}
                                            className="btn btn-xs btn-square bg-red-500/10 hover:bg-red-600 text-red-600 hover:text-white border border-red-500/20 rounded-lg transition-colors"
                                            title="Delete Request"
                                        >
                                            <Trash2 size={13} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyRequestDesktopTable;
