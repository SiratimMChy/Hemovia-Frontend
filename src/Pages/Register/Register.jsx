import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import auth from '../../Firebase/firebase.config';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router';
import axios from 'axios';
import { FaTint } from 'react-icons/fa';
import { ArrowLeft } from 'lucide-react';
import AuthBrandPanel from '../../Components/Auth/AuthBrandPanel';
import { getAuthErrorMessage } from '../../utils/authErrorMessage';
import RegisterForm from './RegisterForm';

const Register = () => {
    const { createUser, logOut } = useContext(AuthContext);
    const [upazilas, setUpazilas] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [district, setDistrict] = useState('');
    const [upazila, setUpazila] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('/upazila.json').then(res => setUpazilas(res.data.upazilas));
        axios.get('/district.json').then(res => setDistricts(res.data.districts));
    }, []);

    const selectedDistrictObj = districts.find(d => d.name === district);
    const filteredUpazilas = selectedDistrictObj
        ? upazilas.filter(u => u.district_id === selectedDistrictObj.id)
        : [];

    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const confirmPassword = e.target.confirmPassword.value;
        const name = e.target.name.value;
        const file = e.target.photoUrl.files[0];
        const bloodGroup = e.target.bloodGroup.value;

        if (password.length < 6) return toast.error('Password must be at least 6 characters long.');
        if (!/[A-Z]/.test(password)) return toast.error('Password must contain at least one uppercase letter.');
        if (!/[a-z]/.test(password)) return toast.error('Password must contain at least one lowercase letter.');
        if (password !== confirmPassword) return toast.error('Passwords do not match.');

        setLoading(true);
        try {
            const res = await axios.post(
                `https://api.imgbb.com/1/upload?&key=${import.meta.env.VITE_IMGBB_API_KEY}`,
                { image: file },
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );
            if (!res.data.success) throw new Error('Photo upload failed');

            const imageUrl = res.data.data.display_url;
            const formData = { email, password, name, imageUrl, bloodGroup, district, upazila };

            await createUser(email, password);
            await updateProfile(auth.currentUser, { displayName: name, photoURL: imageUrl });
            await axios.post(`${import.meta.env.VITE_LOCALHOST_URL || import.meta.env.VITE_API_URL}/users`, formData)
                .catch(err => console.error(err));
            await logOut();
            toast.success('Registration successful! Please log in.');
            navigate('/login');
        } catch (error) {
            toast.error(getAuthErrorMessage(error, 'Failed to create account. Please try again.'));
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 py-8 sm:py-10 overflow-hidden bg-gradient-to-br from-red-50 via-base-100 to-rose-50 dark:from-base-200 dark:via-base-100 dark:to-base-200">
            <title>Register | Hemovia</title>
            <div className="absolute top-0 right-0 w-72 h-72 bg-red-200/40 dark:bg-red-900/15 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-rose-200/40 dark:bg-rose-900/15 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative w-full max-w-6xl bg-base-100 border border-base-300 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <AuthBrandPanel
                    heading="Be the reason someone smiles tomorrow."
                    subtext="Create your free donor profile in under a minute and stay ready when nearby patients need your blood group."
                />

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
                    <div className="mb-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="inline-flex items-center gap-2 bg-base-200 border border-red-200 dark:border-red-900/50 px-3 py-1 rounded-full">
                                <FaTint className="text-red-600 dark:text-red-400" size={11} />
                                <span className="text-red-600 dark:text-red-400 font-bold text-[11px] uppercase tracking-wider">Donor Registration</span>
                            </div>
                            <Link to="/" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-base-content/65 hover:text-red-600 hover:bg-base-200 transition-colors whitespace-nowrap">
                                <ArrowLeft size={13} />
                                <span>Back to Home</span>
                            </Link>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-black text-base-content tracking-tight">
                            Join Our <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">Community</span>
                        </h1>
                        <p className="text-sm text-base-content/65 mt-1">Create your account and start saving lives today.</p>
                    </div>

                    <RegisterForm
                        handleSubmit={handleSubmit}
                        district={district}
                        setDistrict={setDistrict}
                        upazila={upazila}
                        setUpazila={setUpazila}
                        districts={districts}
                        filteredUpazilas={filteredUpazilas}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                        showConfirmPassword={showConfirmPassword}
                        setShowConfirmPassword={setShowConfirmPassword}
                        loading={loading}
                    />
                </div>
            </div>
        </div>
    );
};

export default Register;
