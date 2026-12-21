import { Link } from 'react-router';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { UserCheck, ArrowRight } from 'lucide-react';

const inputClass = 'w-full px-4 py-3 border border-base-300 rounded-xl bg-base-100 text-base-content text-sm placeholder:text-base-content/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 focus:outline-none transition-all duration-200';

const LoginForm = ({
    handleSubmit,
    handleForget,
    handleDemoButtonClick,
    showPassword,
    setShowPassword,
    loading,
}) => {
    return (
        <>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label htmlFor="email" className="block text-xs font-bold text-base-content/80 mb-1.5">Email Address</label>
                    <div className="relative">
                        <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" size={14} />
                        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={`${inputClass} pl-10`} required />
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label htmlFor="password" className="block text-xs font-bold text-base-content/80">Password</label>
                        <button type="button" onClick={handleForget} className="text-xs font-bold text-red-600 dark:text-red-400 hover:underline cursor-pointer">
                            Forgot password?
                        </button>
                    </div>
                    <div className="relative">
                        <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" size={14} />
                        <input id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" className={`${inputClass} pl-10 pr-11`} required />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors cursor-pointer" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                            {showPassword ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
                        </button>
                    </div>
                </div>

                <button type="submit" disabled={loading} className="btn w-full h-12 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white border-0 rounded-xl shadow-md hover:shadow-lg font-bold gap-2 transition-all">
                    {loading ? <span className="loading loading-spinner loading-sm"></span> : <ArrowRight size={16} />}
                    <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                </button>

                <div className="flex items-center gap-3 text-xs font-medium text-base-content/45">
                    <span className="h-px flex-1 bg-base-300"></span>
                    <span>OR</span>
                    <span className="h-px flex-1 bg-base-300"></span>
                </div>

                <button type="button" onClick={handleDemoButtonClick} className="btn btn-outline w-full h-11 border-base-300 hover:bg-base-200 hover:border-base-300 text-base-content rounded-xl font-semibold gap-2">
                    <UserCheck size={16} />
                    <span>Try Demo Login</span>
                </button>
            </form>

            <p className="text-center text-sm text-base-content/65 mt-6 pt-5 border-t border-base-300">
                Don't have an account?{' '}
                <Link to="/Signup" className="text-red-600 dark:text-red-400 font-bold hover:underline">Create Account</Link>
            </p>
        </>
    );
};

export default LoginForm;
