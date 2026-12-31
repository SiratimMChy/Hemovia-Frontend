import { Link, useNavigate } from 'react-router';
import { Building2, MapPin, Calendar, Phone, Eye, Edit3, Trash2, Check, XCircle } from 'lucide-react';

const MyRequestMobileCards = ({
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
        <div className="lg:hidden space-y-3">
            {myRequests.map((request, index) => (
                <div
                    key={request._id}
                    className="bg-base-200 border border-base-300 rounded-2xl p-3.5 sm:p-4 space-y-3 shadow-xs min-w-0"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-base-300">
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="text-xs font-bold text-base-content/50 shrink-0">
                                #{(currentPage - 1) * page + (index + 1)}
                            </span>
                            <span className="badge badge-sm bg-red-600 text-white font-bold shrink-0">
                                {request.bloodGroup}
                            </span>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold capitalize whitespace-nowrap ${getStatusColor(request.donation_status)}`}>
                            {getStatusIcon(request.donation_status)}
                            <span>{request.donation_status}</span>
                        </span>
                    </div>

                    <div className="space-y-2 min-w-0">
                        <p className="text-sm font-bold text-base-content break-words leading-snug">
                            {request.recipientName}
                        </p>
                        <div className="space-y-1.5 text-xs text-base-content/75">
                            <p className="flex items-start gap-2 min-w-0">
                                <Building2 size={14} className="text-red-500 mt-0.5 shrink-0" />
                                <span className="break-words min-w-0">{request.hospitalName}</span>
                            </p>
                            <p className="flex items-start gap-2 min-w-0">
                                <MapPin size={14} className="text-red-500 mt-0.5 shrink-0" />
                                <span className="break-words min-w-0">{request.fullAddress}</span>
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
                                <p className="flex items-center gap-2 min-w-0">
                                    <Calendar size={14} className="text-red-500 shrink-0" />
                                    <span className="break-words min-w-0">{request.donationDate}</span>
                                </p>
                                <p className="flex items-center gap-2 min-w-0">
                                    <Phone size={14} className="text-red-500 shrink-0" />
                                    <span className="break-words min-w-0">{request.mobile}</span>
                                </p>
                            </div>
                            {request.donation_status === 'canceled' && request.cancelReason && (
                                <p className="text-[11px] text-base-content/60 pt-0.5 break-words">
                                    <span className="font-semibold text-base-content/80">Cancel Reason:</span> {request.cancelReason}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2.5 border-t border-base-300">
                        {request.donation_status === 'inprogress' && (
                            <button
                                type="button"
                                onClick={() => handleStatusChange(request._id, 'done')}
                                className="btn btn-sm bg-emerald-500/10 hover:bg-emerald-600 text-emerald-600 hover:text-white border border-emerald-500/20 rounded-xl flex-1 gap-1.5 text-xs font-semibold min-w-[76px] transition-colors"
                            >
                                <Check size={13} />
                                <span>Done</span>
                            </button>
                        )}
                        {(request.donation_status === 'pending' || request.donation_status === 'inprogress') && (
                            <button
                                type="button"
                                onClick={() => handleStatusChange(request._id, 'canceled')}
                                className="btn btn-sm bg-amber-500/10 hover:bg-amber-600 text-amber-600 hover:text-white border border-amber-500/20 rounded-xl flex-1 gap-1.5 text-xs font-semibold min-w-[76px] transition-colors"
                            >
                                <XCircle size={13} />
                                <span>Cancel</span>
                            </button>
                        )}
                        <Link
                            to={`/dashboard/view-request/${request._id}`}
                            className="btn btn-sm btn-outline border-base-300 hover:bg-base-300 text-base-content rounded-xl flex-1 gap-1.5 text-xs font-semibold min-w-[76px]"
                        >
                            <Eye size={13} />
                            <span>View</span>
                        </Link>
                        <button
                            type="button"
                            onClick={() => !checkDemoRestriction() && navigate(`/dashboard/edit-request/${request._id}`, { state: { from: '/dashboard/myRequest' } })}
                            className="btn btn-sm bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 dark:from-slate-600 dark:to-slate-700 border-0 text-white rounded-xl flex-1 gap-1.5 text-xs font-semibold min-w-[76px]"
                        >
                            <Edit3 size={13} />
                            <span>Edit</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleDelete(request._id)}
                            className="btn btn-sm bg-red-500/10 hover:bg-red-600 text-red-600 hover:text-white border border-red-500/20 rounded-xl flex-1 gap-1.5 text-xs font-semibold min-w-[76px] transition-colors"
                        >
                            <Trash2 size={13} />
                            <span>Delete</span>
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MyRequestMobileCards;
