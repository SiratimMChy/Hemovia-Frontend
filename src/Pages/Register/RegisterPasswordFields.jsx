import { FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const inputClass = 'w-full pl-9 pr-10 py-2.5 border border-base-300 rounded-xl bg-base-100 text-base-content text-sm placeholder:text-base-content/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 focus:outline-none transition-all duration-200';
const labelClass = 'block text-xs font-bold text-base-content/80 mb-1.5';

const RegisterPasswordFields = ({
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
}) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
                <label htmlFor="password" className={labelClass}>Password</label>
                <div className="relative">
                    <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" size={13} />
                    <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Create password"
                        className={inputClass}
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                    </button>
                </div>
            </div>

            <div>
                <label htmlFor="confirmPassword" className={labelClass}>Confirm Password</label>
                <div className="relative">
                    <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" size={13} />
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Confirm password"
                        className={inputClass}
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors cursor-pointer"
                        aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    >
                        {showConfirmPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RegisterPasswordFields;
