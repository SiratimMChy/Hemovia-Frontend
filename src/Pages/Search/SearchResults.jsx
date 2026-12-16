import { FaSearch, FaTint, FaMapMarkerAlt, FaPhone, FaHospital, FaCalendarAlt, FaClock, FaEye } from 'react-icons/fa';

const SearchResults = ({ donors, isSearched, getStatusBadge, handleViewDetails }) => {
    if (!isSearched) return null;

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-base-content">Matching Requests</h2>
                <span className="badge badge-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold border-0">
                    {donors.length} {donors.length === 1 ? 'Request' : 'Requests'} Found
                </span>
            </div>

            {donors.length === 0 ? (
                <div className="bg-base-200 rounded-2xl shadow-lg border border-base-300 p-12 text-center">
                    <FaSearch size={48} className="mx-auto text-base-content/40 mb-4" />
                    <h3 className="text-2xl font-bold text-base-content mb-2">No Requests Found</h3>
                    <p className="text-base-content/70">No requests match your search criteria. Try adjusting your filters.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {donors.map((req) => {
                        const badge = getStatusBadge(req.donation_status);
                        const locationText = [req.recipientUpazila, req.recipientDistrict].filter(Boolean).join(', ');
                        return (
                            <div key={req._id} className="bg-base-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 border border-base-300 overflow-hidden flex flex-col justify-between h-full">
                                <div className="p-5 pb-4 border-b border-base-300 space-y-2.5">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-gradient-to-br from-red-500 to-red-600 text-white shadow-sm font-black text-sm tracking-wider shrink-0">
                                            <FaTint className="text-white text-xs shrink-0" />
                                            <span>{req.bloodGroup}</span>
                                        </div>
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 ${badge.classes}`}>
                                            {badge.icon}
                                            <span>{badge.label}</span>
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-base md:text-lg text-base-content leading-snug break-words">
                                        {req.recipientName}
                                    </h3>
                                </div>

                                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                    <div className="space-y-3">
                                        {locationText && (
                                            <div className="flex items-start gap-2.5">
                                                <FaMapMarkerAlt className="text-red-500 mt-1 shrink-0" size={14} />
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Location</p>
                                                    <p className="text-sm font-medium text-base-content break-words">{locationText}</p>
                                                </div>
                                            </div>
                                        )}

                                        {req.mobile && (
                                            <div className="flex items-start gap-2.5">
                                                <FaPhone className="text-red-500 mt-1 shrink-0" size={13} />
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Contact</p>
                                                    <a href={`tel:${req.mobile}`} className="text-sm font-semibold text-base-content hover:text-red-600 transition-colors">
                                                        {req.mobile}
                                                    </a>
                                                </div>
                                            </div>
                                        )}

                                        {req.hospitalName && (
                                            <div className="flex items-start gap-2.5">
                                                <FaHospital className="text-red-500 mt-1 shrink-0" size={14} />
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Hospital</p>
                                                    <p className="text-sm text-base-content/80 font-medium break-words">{req.hospitalName}</p>
                                                </div>
                                            </div>
                                        )}

                                        {(req.donationDate || req.donationTime) && (
                                            <div className="pt-2.5 border-t border-base-300 grid grid-cols-2 gap-3">
                                                {req.donationDate && (
                                                    <div className="flex items-start gap-2 min-w-0">
                                                        <FaCalendarAlt className="text-red-500 mt-0.5 shrink-0" size={13} />
                                                        <div className="min-w-0">
                                                            <p className="text-xs text-base-content/60 font-semibold">Date</p>
                                                            <p className="text-xs text-base-content/80 font-medium break-words">{req.donationDate}</p>
                                                        </div>
                                                    </div>
                                                )}
                                                {req.donationTime && (
                                                    <div className="flex items-start gap-2 min-w-0">
                                                        <FaClock className="text-red-500 mt-0.5 shrink-0" size={13} />
                                                        <div className="min-w-0">
                                                            <p className="text-xs text-base-content/60 font-semibold">Time</p>
                                                            <p className="text-xs text-base-content/80 font-medium break-words">{req.donationTime}</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-3 border-t border-base-300">
                                        <button
                                            onClick={() => handleViewDetails(req._id)}
                                            className="btn bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 w-full flex items-center justify-center gap-2 font-semibold"
                                        >
                                            <FaEye size={15} />
                                            <span>View Details</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default SearchResults;
