import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import auth from '../../Firebase/firebase.config';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { FaTint } from 'react-icons/fa';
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
        <div className="min-h-screen bg-base-100 flex items-center justify-center px-4 py-10">
            <title>Register | Hemovia</title>
            <div className="w-full max-w-2xl">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 bg-base-200 border-2 border-red-100 dark:border-red-900/50 px-4 py-1.5 rounded-full mb-3 shadow-sm">
                        <FaTint className="text-red-600 dark:text-red-400" size={12} />
                        <span className="text-red-600 dark:text-red-400 font-bold text-xs uppercase tracking-wider">Donor Registration</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-base-content mb-3 tracking-tight">
                        Join Our <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Community</span>
                    </h1>
                    <p className="text-base-content/60 text-base">Create your account and start saving lives today</p>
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
    );
};

export default Register;
