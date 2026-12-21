import { Link } from 'react-router';
import { Plus } from 'lucide-react';

const FILTERS = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'inprogress', label: 'In Progress' },
    { value: 'done', label: 'Completed' },
    { value: 'canceled', label: 'Canceled' },
];

const MyRequestHeader = ({ statusFilter, onStatusFilterChange, showingCount, totalCount }) => {
    return (
        <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-base-200 border border-base-300 rounded-2xl p-3 sm:p-5 shadow-xs min-w-0">
                <div className="min-w-0">
                    <h1 className="text-lg sm:text-2xl font-bold text-base-content break-words">
                        My Donation <span className="text-red-600 font-extrabold">Requests</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-base-content/70 mt-0.5">
                        Manage, edit, and track all blood requests you created.
                    </p>
                </div>
                <Link
                    to="/dashboard/addRequest"
                    className="btn btn-sm bg-red-600 hover:bg-red-700 text-white border-none rounded-xl text-xs font-semibold gap-1.5 shadow-xs shrink-0 self-start sm:self-center"
                >
                    <Plus size={15} />
                    <span>New Request</span>
                </Link>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                    {FILTERS.map(({ value, label }) => {
                        const active = statusFilter === value;
                        return (
                            <button
                                key={value}
                                type="button"
                                onClick={() => onStatusFilterChange(value)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                                    active
                                        ? 'bg-red-600 text-white border-red-600 shadow-xs'
                                        : 'bg-base-200 text-base-content/75 border-base-300 hover:border-red-300 hover:text-red-600'
                                }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>
                <span className="text-xs font-semibold text-base-content/60">
                    Showing {showingCount} of {totalCount} requests
                </span>
            </div>
        </div>
    );
};

export default MyRequestHeader;
