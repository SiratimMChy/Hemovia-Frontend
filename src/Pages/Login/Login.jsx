import { signInWithEmailAndPassword } from 'firebase/auth';
import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import auth from '../../Firebase/firebase.config';
import { AuthContext } from '../../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { FaLock } from 'react-icons/fa';
import { ArrowLeft } from 'lucide-react';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import AuthBrandPanel from '../../Components/Auth/AuthBrandPanel';
import LoginForm from './LoginForm';
import DemoLoginModal from './DemoLoginModal';
import { getAuthErrorMessage } from '../../utils/authErrorMessage';

const Login = () => {
    const { setUser } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const path = location.state ? location.state : '/';
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showDemoModal, setShowDemoModal] = useState(false);
    const [demoUsers, setDemoUsers] = useState([]);
    const [loadingDemo, setLoadingDemo] = useState(false);
    const axiosSecure = useAxiosSecure();

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        signInWithEmailAndPassword(auth, e.target.email.value, e.target.password.value)
            .then((userCredential) => {
                setUser(userCredential.user);
                toast.success('Login successful!');
                navigate(path);
            })
            .catch((error) => {
                console.log(error);
                toast.error(getAuthErrorMessage(error, 'Invalid email or password. Please try again.'));
            })
            .finally(() => setLoading(false));
    };

    const handleDemoButtonClick = async () => {
        setShowDemoModal(true);
        setLoadingDemo(true);
        try {
            const response = await axiosSecure.get('/demo-users');
            const list = response.data.users || response.data;
            if (!list || list.length === 0) throw new Error('No demo users found');
            setDemoUsers(list);
        } catch (error) {
            console.error('Error fetching demo users:', error);
            toast.error('Failed to load demo accounts. Please try again.');
        } finally {
            setLoadingDemo(false);
        }
    };

    const handleDemoLogin = (demoUser) => {
        const emailInput = document.querySelector('input[name="email"]');
        const passwordInput = document.querySelector('input[name="password"]');
        if (emailInput && passwordInput) {
            emailInput.value = demoUser.email;
            passwordInput.value = demoUser.email === 'donor@hemovia.com'
                ? 'Donor@123'
                : demoUser.email === 'admin@hemovia.com' ? 'Admin@123' : 'Demo@123';
        }
        setShowDemoModal(false);
    };

    const handleForget = (e) => {
        e.preventDefault();
        const emailValue = e.target.form.email.value.trim();
        navigate(emailValue ? `/forgetpassword/${encodeURIComponent(emailValue)}` : '/forgetpassword');
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 py-8 sm:py-10 overflow-hidden bg-gradient-to-br from-red-50 via-base-100 to-rose-50 dark:from-base-200 dark:via-base-100 dark:to-base-200">
            <title>Login | Hemovia</title>
            <div className="absolute top-0 right-0 w-72 h-72 bg-red-200/40 dark:bg-red-900/15 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-rose-200/40 dark:bg-rose-900/15 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative w-full max-w-5xl bg-base-100 border border-base-300 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <AuthBrandPanel
                    heading="Welcome back to the donor community."
                    subtext="Sign in to respond to urgent requests, download shareable posters, and track every donation."
                />

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                    <div className="mb-7">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="inline-flex items-center gap-2 bg-base-200 border border-red-200 dark:border-red-900/50 px-3 py-1 rounded-full">
                                <FaLock className="text-red-600 dark:text-red-400" size={11} />
                                <span className="text-red-600 dark:text-red-400 font-bold text-[11px] uppercase tracking-wider">Member Access</span>
                            </div>
                            <Link to="/" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-base-content/65 hover:text-red-600 hover:bg-base-200 transition-colors whitespace-nowrap">
                                <ArrowLeft size={13} />
                                <span>Back to Home</span>
                            </Link>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-black text-base-content tracking-tight">
                            Welcome <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">Back</span>
                        </h1>
                        <p className="text-sm text-base-content/65 mt-1">Sign in to continue your life-saving journey.</p>
                    </div>

                    <LoginForm
                        handleSubmit={handleSubmit}
                        handleForget={handleForget}
                        handleDemoButtonClick={handleDemoButtonClick}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                        loading={loading}
                    />
                </div>
            </div>

            <DemoLoginModal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} loadingDemo={loadingDemo} demoUsers={demoUsers} onDemoLogin={handleDemoLogin} />
        </div>
    );
};

export default Login;
