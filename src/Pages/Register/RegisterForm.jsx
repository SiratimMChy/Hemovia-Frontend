import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { FaUser, FaEnvelope, FaTint, FaMapMarkerAlt } from 'react-icons/fa';
import { UserPlus } from 'lucide-react';
import PasswordRequirements from './PasswordRequirements';
import RegisterPasswordFields from './RegisterPasswordFields';

const inputClass = 'w-full px-3.5 py-2.5 border border-base-300 rounded-xl bg-base-100 text-base-content text-sm placeholder:text-base-content/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 focus:outline-none transition-all duration-200';
const labelClass = 'block text-xs font-bold text-base-content/80 mb-1.5';

const RegisterForm = ({
    handleSubmit,
    district,
    setDistrict,
    upazila,
    setUpazila,
    districts,
    filteredUpazilas,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    loading,
}) => {
    const [photoPreview, setPhotoPreview] = useState('');

    useEffect(() => {
        return () => {
            if (photoPreview) URL.revokeObjectURL(photoPreview);
        };
    }, [photoPreview]);

    const handlePhotoChange = (e) => {
        const file = e.target.files?.[0];
        setPhotoPreview(file ? URL.createObjectURL(file) : '');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <fieldset className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                        <label htmlFor="name" className={labelClass}>Full Name</label>
                        <div className="relative">
                            <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" size={13} />
                            <input id="name" name="name" type="text" autoComplete="name" placeholder="Your full name" className={`${inputClass} pl-9`} required />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="email" className={labelClass}>Email Address</label>
                        <div className="relative">
                            <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" size={13} />
                            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={`${inputClass} pl-9`} required />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-end">
                    <div className="sm:col-span-2">
                        <label htmlFor="photoUrl" className={labelClass}>Profile Photo</label>
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-full bg-base-200 border border-base-300 flex items-center justify-center overflow-hidden shrink-0">
                                {photoPreview
                                    ? <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                                    : <FaUser className="text-base-content/35" size={15} />}
                            </div>
                            <input
                                id="photoUrl"
                                name="photoUrl"
                                type="file"
                                accept="image/*"
                                onChange={handlePhotoChange}
                                className="file-input file-input-bordered file-input-sm w-full h-10 border-base-300 rounded-xl bg-base-100 text-base-content text-xs focus:border-red-500 focus:outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="bloodGroup" className={labelClass}>Blood Group</label>
                        <div className="relative">
                            <FaTint className="absolute left-3.5 top-1/2 -translate-y-1/2 text-red-500 pointer-events-none" size={13} />
                            <select id="bloodGroup" name="bloodGroup" defaultValue="" className={`${inputClass} pl-9`} required>
                                <option disabled value="">Select</option>
                                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                                    <option key={bg} value={bg}>{bg}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                        <label htmlFor="district" className={labelClass}>District</label>
                        <div className="relative">
                            <FaMapMarkerAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40 pointer-events-none" size={13} />
                            <select id="district" value={district} onChange={(e) => { setDistrict(e.target.value); setUpazila(''); }} className={`${inputClass} pl-9`} required>
                                <option disabled value="">Choose District</option>
                                {districts.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="upazila" className={labelClass}>Upazila</label>
                        <div className="relative">
                            <FaMapMarkerAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40 pointer-events-none" size={13} />
                            <select id="upazila" value={upazila} onChange={(e) => setUpazila(e.target.value)} disabled={!district} className={`${inputClass} pl-9 disabled:opacity-60 disabled:cursor-not-allowed`} required>
                                <option disabled value="">{district ? 'Choose Upazila' : 'Select district first'}</option>
                                {filteredUpazilas.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                <RegisterPasswordFields
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                    showConfirmPassword={showConfirmPassword}
                    setShowConfirmPassword={setShowConfirmPassword}
                />
                <PasswordRequirements />
            </fieldset>

            <button type="submit" disabled={loading} className="btn w-full h-12 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white border-0 rounded-xl shadow-md hover:shadow-lg font-bold gap-2 transition-all">
                {loading ? <span className="loading loading-spinner loading-sm"></span> : <UserPlus size={16} />}
                <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
            </button>

            <p className="text-center text-sm text-base-content/65 pt-4 border-t border-base-300">
                Already have an account?{' '}
                <Link to="/login" className="text-red-600 dark:text-red-400 font-bold hover:underline">Sign In</Link>
            </p>
        </form>
    );
};

export default RegisterForm;
