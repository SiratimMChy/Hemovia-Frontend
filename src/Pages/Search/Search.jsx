import axios from 'axios';
import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import useAxios from '../../Hooks/useAxios';
import { AuthContext } from '../../Provider/AuthProvider';
import { FaClock, FaCheckCircle, FaExclamationCircle, FaTimesCircle, FaSearch } from 'react-icons/fa';
import SearchForm from './SearchForm';
import SearchResults from './SearchResults';

const Search = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [upazilas, setUpazilas] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [bloodGroup, setBloodGroup] = useState('');
    const [district, setDistrict] = useState('');
    const [upazila, setUpazila] = useState('');
    const [donors, setDonors] = useState([]);
    const [isSearched, setIsSearched] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const axiosInstance = useAxios();

    useEffect(() => {
        axios.get('/upazila.json').then(res => setUpazilas(res.data.upazilas));
        axios.get('/district.json').then(res => setDistricts(res.data.districts));
    }, []);

    const selectedDistrictObj = districts.find(d => d.name === district);
    const filteredUpazilas = selectedDistrictObj
        ? upazilas.filter(u => u.district_id === selectedDistrictObj.id)
        : [];

    const handleSearch = (e) => {
        e.preventDefault();
        if (!bloodGroup && !district && !upazila) {
            toast.error('Please select at least one filter.');
            return;
        }
        setIsLoading(true);
        axiosInstance.get(`/search-request?bloodGroup=${encodeURIComponent(bloodGroup)}&district=${encodeURIComponent(district)}&upazila=${encodeURIComponent(upazila)}`)
            .then(res => {
                setDonors(res.data);
                setIsSearched(true);
            })
            .catch(err => console.error(err))
            .finally(() => setIsLoading(false));
    };

    const handleClear = () => {
        setBloodGroup('');
        setDistrict('');
        setUpazila('');
        setDonors([]);
        setIsSearched(false);
    };

    const handleViewDetails = (id) => navigate(user ? `/dashboard/view-request/${id}` : '/login');

    const getStatusBadge = (status) => {
        switch (status?.toLowerCase()) {
            case 'pending':
                return {
                    label: 'Pending',
                    icon: <FaExclamationCircle className="w-3 h-3 text-amber-500 shrink-0" />,
                    classes: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30'
                };
            case 'inprogress':
                return {
                    label: 'In Progress',
                    icon: <FaClock className="w-3 h-3 text-blue-500 shrink-0" />,
                    classes: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/30'
                };
            case 'done':
                return {
                    label: 'Completed',
                    icon: <FaCheckCircle className="w-3 h-3 text-emerald-500 shrink-0" />,
                    classes: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                };
            case 'canceled':
                return {
                    label: 'Canceled',
                    icon: <FaTimesCircle className="w-3 h-3 text-rose-500 shrink-0" />,
                    classes: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/30'
                };
            default:
                return {
                    label: status || 'Pending',
                    icon: <FaExclamationCircle className="w-3 h-3 text-amber-500 shrink-0" />,
                    classes: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30'
                };
        }
    };

    return (
        <div className="min-h-screen bg-base-100 py-12">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-10 sm:mb-12">
                    <div className="inline-flex items-center gap-2 bg-base-200 border-2 border-red-100 dark:border-red-900/50 px-4 py-1.5 rounded-full mb-3 shadow-sm">
                        <FaSearch className="text-red-600 dark:text-red-400" size={12} />
                        <span className="text-red-600 dark:text-red-400 font-bold text-xs uppercase tracking-wider">Find Requests Nearby</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-base-content mb-3 tracking-tight">
                        Search Blood <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Requests</span>
                    </h1>
                    <p className="text-base-content/70 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
                        Find blood donation requests in your area. Select your filters to get started.
                    </p>
                </div>

                <SearchForm
                    handleSearch={handleSearch}
                    handleClear={handleClear}
                    isLoading={isLoading}
                    bloodGroup={bloodGroup}
                    setBloodGroup={setBloodGroup}
                    districts={districts}
                    district={district}
                    setDistrict={setDistrict}
                    upazila={upazila}
                    setUpazila={setUpazila}
                    filteredUpazilas={filteredUpazilas}
                    hasFilters={Boolean(bloodGroup || district || upazila || isSearched)}
                />

                <SearchResults
                    donors={donors}
                    isSearched={isSearched}
                    getStatusBadge={getStatusBadge}
                    handleViewDetails={handleViewDetails}
                />
            </div>
        </div>
    );
};

export default Search;
