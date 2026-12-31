import { Droplet } from 'lucide-react';
import { useEffect, useContext, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { AuthContext } from '../../Provider/AuthProvider';
import axios from 'axios';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useDemoRestriction } from '../../Hooks/useDemoRestriction';
import AddRequestForm from './AddRequestForm';

const AddRequest = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [upazilas, setUpazilas] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [district, setDistrict] = useState('');
    const [upazila, setUpazila] = useState('');
    const [loading, setLoading] = useState(false);
    const { checkDemoRestriction } = useDemoRestriction();
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        axios.get('/upazila.json')
            .then(res => {
                setUpazilas(res.data.upazilas);
            });

        axios.get('/district.json')
            .then(res => {
                setDistricts(res.data.districts);
            });
    }, []);

    const selectedDistrictObj = districts.find(d => d.name === district);
    const filteredUpazilas = selectedDistrictObj
        ? upazilas.filter(u => u.district_id === selectedDistrictObj.id)
        : [];

    const handleRequest = (e) => {
        e.preventDefault();
        if (checkDemoRestriction()) {
            return;
        }
        if (loading) {
            return;
        }

        const form = e.target;
        const requesterName = form.requesterName.value.trim();
        const requesterEmail = form.requesterEmail.value.trim();
        const recipientName = form.recipientName.value.trim();
        const recipientDistrict = form.recipientDistrict.value;
        const recipientUpazila = form.recipientUpazila.value;
        const hospitalName = form.hospitalName.value.trim();
        const fullAddress = form.fullAddress.value.trim();
        const bloodGroup = form.bloodGroup.value;
        const donationDate = form.donationDate.value;
        const donationTime = form.donationTime.value;
        const requestMessage = form.requestMessage.value.trim();
        const mobile = form.mobile.value.trim();

        const formData = {
            requesterName,
            requesterEmail,
            recipientName,
            recipientDistrict,
            recipientUpazila,
            hospitalName,
            fullAddress,
            bloodGroup,
            donationDate,
            donationTime,
            requestMessage,
            mobile,
            donation_status: 'pending'
        };

        setLoading(true);
        axiosSecure.post('/requests', formData)
            .then(res => {
                if (res.data.insertedId) {
                    toast.success('Donation request created successfully!');
                    navigate('/dashboard/myRequest');
                }
            })
            .catch(err => {
                console.log(err);
                if (err.response?.status === 409) {
                    toast.error(err.response.data?.message || 'You already have a pending request with these details. Please check My Requests.');
                } else {
                    toast.error('Failed to create donation request. Please try again.');
                }
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div className="min-h-screen flex items-stretch sm:items-center justify-center px-0 sm:px-6 py-0 sm:py-6 bg-base-100">
            <div className="w-full min-h-screen sm:min-h-0 sm:max-w-3xl bg-base-200 rounded-none sm:rounded-2xl shadow-none sm:shadow-lg p-4 sm:p-6 md:p-8 border-0 sm:border-2 border-base-300">
                <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-2 bg-base-100 border-2 border-red-100 dark:border-red-900/50 px-4 py-1.5 rounded-full mb-3 shadow-sm">
                        <Droplet className="text-red-600 dark:text-red-400 fill-red-600" size={14} />
                        <span className="text-red-600 dark:text-red-400 font-bold text-xs uppercase tracking-wider">
                            Urgent Need
                        </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-base-content tracking-tight">
                        Blood Donation <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">Request</span>
                    </h2>
                </div>

                <AddRequestForm
                    user={user}
                    district={district}
                    setDistrict={setDistrict}
                    upazila={upazila}
                    setUpazila={setUpazila}
                    districts={districts}
                    filteredUpazilas={filteredUpazilas}
                    loading={loading}
                    onSubmit={handleRequest}
                />
            </div>
        </div>
    );
};

export default AddRequest;