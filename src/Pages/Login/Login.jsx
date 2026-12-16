import { signInWithEmailAndPassword } from 'firebase/auth';
import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import auth from '../../Firebase/firebase.config';
import { AuthContext } from '../../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { Card, Button, Input } from '../../Components/UI';
import DemoLoginModal from './DemoLoginModal';
import { SPACING, TYPOGRAPHY } from '../../styles/designSystem';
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
        const email = e.target.email.value;
        const password = e.target.password.value;
        setLoading(true);
        signInWithEmailAndPassword(auth, email, password)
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

    const fetchDemoUsers = async () => {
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

    const handleDemoButtonClick = () => {
        setShowDemoModal(true);
        fetchDemoUsers();
    };

    const handleDemoLogin = (demoUser) => {
        const emailInput = document.querySelector('input[name="email"]');
        const passwordInput = document.querySelector('input[name="password"]');
        if (emailInput && passwordInput) {
            emailInput.value = demoUser.email;
            let password = 'Demo@123';
            if (demoUser.email === 'donor@hemovia.com') password = 'Donor@123';
            else if (demoUser.email === 'admin@hemovia.com') password = 'Admin@123';
            passwordInput.value = password;
        }
        setShowDemoModal(false);
    };

    const handleForget = (e) => {
        e.preventDefault();
        const emailValue = e.target.form.email.value.trim();
        navigate(emailValue ? `/forgetpassword/${encodeURIComponent(emailValue)}` : '/forgetpassword');
    };

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center px-4 py-10">
            <title>Login | Hemovia</title>
            <div className="w-full max-w-lg">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 bg-base-200 border-2 border-red-100 dark:border-red-900/50 px-4 py-1.5 rounded-full mb-3 shadow-sm">
                        <FaLock className="text-red-600 dark:text-red-400" size={12} />
                        <span className="text-red-600 dark:text-red-400 font-bold text-xs uppercase tracking-wider">Member Access</span>
                    </div>
                    <h1 className={`${TYPOGRAPHY.heading.h1} ${SPACING.marginMd} tracking-tight`}>
                        Welcome <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Back</span>
                    </h1>
                    <p className={TYPOGRAPHY.body.large}>Sign in to continue your life-saving journey</p>
                </div>
                <Card variant="elevated">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <fieldset className="space-y-5">
                            <Input id="email" name="email" type="email" label="Email Address" placeholder="Enter your email address" icon={FaEnvelope} autoComplete="email" required />
                            <div>
                                <label className="block text-sm font-semibold text-base-content mb-2">
                                    <FaLock className="inline mr-2 text-base-content/60" /> Password
                                </label>
                                <div className="relative">
                                    <input id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" className="w-full px-4 py-3 border-2 border-base-300 rounded-xl bg-base-100 text-base-content focus:border-red-500 focus:outline-none transition-all duration-300 pr-12" placeholder="Enter your password" required />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-base-content transition-colors" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                            </div>
                            <div className="text-right">
                                <button type="button" onClick={handleForget} className="text-red-600 hover:text-red-700 text-sm font-bold transition-colors">Forgot password?</button>
                            </div>
                            <Button type="submit" loading={loading} className="w-full">Sign In</Button>
                            <Button type="button" variant="secondary" onClick={handleDemoButtonClick} className="w-full">Try Demo Login</Button>
                        </fieldset>
                        <div className="text-center mt-6 pt-6 border-t border-base-300">
                            <p className="text-base-content/60">Don't have an account? <Link className="text-red-600 hover:text-red-700 font-bold transition-colors" to="/Signup">Create Account</Link></p>
                        </div>
                    </form>
                </Card>
            </div>
            <DemoLoginModal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} loadingDemo={loadingDemo} demoUsers={demoUsers} onDemoLogin={handleDemoLogin} />
        </div>
    );
};

export default Login;
