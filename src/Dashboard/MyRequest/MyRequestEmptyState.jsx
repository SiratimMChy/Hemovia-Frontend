import { Link } from 'react-router';
import { Droplet, Plus } from 'lucide-react';

const MyRequestEmptyState = ({ statusFilter }) => {
    return (
        <div className="bg-base-200 border border-base-300 rounded-2xl p-8 sm:p-12 text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 text-red-600 flex items-center justify-center mx-auto mb-4">
                <Droplet size={28} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-base-content mb-1.5">
                No Requests Found
            </h3>
            <p className="text-xs sm:text-sm text-base-content/65 mb-5 max-w-md mx-auto">
                {statusFilter === 'all'
                    ? "You haven't created any donation requests yet."
                    : `No requests found with status "${statusFilter}".`}
            </p>
            <Link
                to="/dashboard/addRequest"
                className="btn btn-sm bg-red-600 hover:bg-red-700 text-white border-0 rounded-xl gap-1.5 font-semibold shadow-xs"
            >
                <Plus size={15} />
                <span>Create Your First Request</span>
            </Link>
        </div>
    );
};

export default MyRequestEmptyState;
