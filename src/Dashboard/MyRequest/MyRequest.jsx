import { useEffect, useState } from 'react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';
import { useDemoRestriction } from '../../Hooks/useDemoRestriction';
import { getStatusIcon, getStatusColor, updateRequestStatus } from '../utils/requestHelpers';
import MyRequestHeader from './MyRequestHeader';
import MyRequestStatCards from './MyRequestStatCards';
import MyRequestEmptyState from './MyRequestEmptyState';
import MyRequestDesktopTable from './MyRequestDesktopTable';
import MyRequestMobileCards from './MyRequestMobileCards';
import MyRequestPagination from './MyRequestPagination';

const MyRequest = () => {
    const [totalRequests, setTotalRequests] = useState(0);
    const [myRequests, setMyRequests] = useState([]);
    const [page] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const { checkDemoRestriction } = useDemoRestriction();
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        let isMounted = true;
        axiosSecure.get(`/myRequests?page=${currentPage - 1}&size=${page}&status=${statusFilter}`)
            .then((response) => {
                if (!isMounted) return;
                setMyRequests(response.data.requests || []);
                setTotalRequests(response.data.totalRequests || 0);
            })
            .catch((err) => console.error(err))
            .finally(() => {
                if (isMounted) setLoading(false);
            });
        return () => { isMounted = false; };
    }, [axiosSecure, currentPage, page, statusFilter]);

    const numberOfPages = Math.ceil(totalRequests / page);

    const handleFilterChange = (nextFilter) => {
        if (nextFilter === statusFilter) return;
        setLoading(true);
        setStatusFilter(nextFilter);
        setCurrentPage(1);
    };

    const handlePageChange = (nextPage) => {
        if (nextPage === currentPage || nextPage < 1 || nextPage > numberOfPages) return;
        setLoading(true);
        setCurrentPage(nextPage);
    };

    const handleStatusChange = (id, newStatus) => {
        if (checkDemoRestriction()) return;
        updateRequestStatus(axiosSecure, id, newStatus, (updateData) => {
            setMyRequests((prev) => prev.map((item) => (item._id === id ? { ...item, ...updateData } : item)));
        });
    };

    const handleDelete = (id) => {
        if (checkDemoRestriction()) return;
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this donation request!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (!result.isConfirmed) return;
            axiosSecure.delete(`/delete-request/${id}`)
                .then((res) => {
                    if (res.data.deletedCount == 1) {
                        setMyRequests((prev) => prev.filter((item) => item._id !== id));
                        setTotalRequests((prev) => Math.max(0, prev - 1));
                        Swal.fire({ title: 'Deleted!', text: 'Your donation request has been deleted.', icon: 'success', confirmButtonColor: '#dc2626' });
                    }
                })
                .catch((err) => {
                    console.log(err);
                    Swal.fire({ title: 'Error!', text: 'Failed to delete the request. Please try again.', icon: 'error', confirmButtonColor: '#dc2626' });
                });
        });
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] bg-base-100 flex items-center justify-center p-4">
                <div className="text-center">
                    <span className="loading loading-spinner loading-lg text-red-600"></span>
                    <p className="text-base-content/60 text-sm mt-3 font-medium">Loading your requests...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-7xl mx-auto space-y-4 sm:space-y-6">
            <MyRequestHeader
                statusFilter={statusFilter}
                onStatusFilterChange={handleFilterChange}
                showingCount={myRequests.length}
                totalCount={totalRequests}
            />

            <MyRequestStatCards totalRequests={totalRequests} myRequests={myRequests} />

            {myRequests.length === 0 ? (
                <MyRequestEmptyState statusFilter={statusFilter} />
            ) : (
                <>
                    <MyRequestMobileCards
                        myRequests={myRequests}
                        currentPage={currentPage}
                        page={page}
                        handleStatusChange={handleStatusChange}
                        handleDelete={handleDelete}
                        checkDemoRestriction={checkDemoRestriction}
                        getStatusColor={getStatusColor}
                        getStatusIcon={getStatusIcon}
                    />
                    <MyRequestDesktopTable
                        myRequests={myRequests}
                        currentPage={currentPage}
                        page={page}
                        handleStatusChange={handleStatusChange}
                        handleDelete={handleDelete}
                        checkDemoRestriction={checkDemoRestriction}
                        getStatusColor={getStatusColor}
                        getStatusIcon={getStatusIcon}
                    />
                </>
            )}

            <MyRequestPagination
                currentPage={currentPage}
                numberOfPages={numberOfPages}
                totalRequests={totalRequests}
                handlePrevPage={() => handlePageChange(currentPage - 1)}
                handleNextPage={() => handlePageChange(currentPage + 1)}
                setCurrentPage={handlePageChange}
            />
        </div>
    );
};

export default MyRequest;
