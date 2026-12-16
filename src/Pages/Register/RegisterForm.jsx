import { Link } from 'react-router';
import { FaUser, FaEnvelope, FaImage, FaTint, FaMapMarkerAlt } from 'react-icons/fa';
import { Card, Button } from '../../Components/UI';
import PasswordRequirements from './PasswordRequirements';
import RegisterPasswordFields from './RegisterPasswordFields';

const fieldClass = 'w-full px-4 py-3 border-2 border-base-300 rounded-xl bg-base-100 text-base-content focus:border-red-500 focus:outline-none transition-all duration-300';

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
    return (
        <Card variant="elevated">
            <form onSubmit={handleSubmit}>
                <fieldset className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-base-content mb-2">
                            <FaUser className="inline mr-2 text-base-content/60" /> Full Name
                        </label>
                        <input id="name" name="name" type="text" autoComplete="name" className={fieldClass} placeholder="Enter your full name" required />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-base-content mb-2">
                            <FaEnvelope className="inline mr-2 text-base-content/60" /> Email Address
                        </label>
                        <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} placeholder="Enter your email address" required />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-base-content mb-2">
                                <FaImage className="inline mr-2 text-base-content/60" /> Profile Photo
                            </label>
                            <input
                                id="photoUrl"
                                name="photoUrl"
                                type="file"
                                accept="image/*"
                                className="file-input file-input-bordered w-full h-[50px] border-2 border-base-300 rounded-xl bg-base-100 text-base-content focus:border-red-500 focus:outline-none"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-base-content mb-2">
                                <FaTint className="inline mr-2 text-red-500" /> Blood Group
                            </label>
                            <select id="bloodGroup" name="bloodGroup" defaultValue="" className={fieldClass} required>
                                <option disabled value="">Choose Blood Group</option>
                                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                                    <option key={bg} value={bg}>{bg}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-base-content mb-2">
                                <FaMapMarkerAlt className="inline mr-2 text-base-content/60" /> District
                            </label>
                            <select
                                id="district"
                                value={district}
                                onChange={(e) => { setDistrict(e.target.value); setUpazila(''); }}
                                className={fieldClass}
                                required
                            >
                                <option disabled value="">Choose District</option>
                                {districts.map(d => (
                                    <option key={d.id} value={d.name}>{d.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-base-content mb-2">
                                <FaMapMarkerAlt className="inline mr-2 text-base-content/60" /> Upazila
                            </label>
                            <select
                                id="upazila"
                                value={upazila}
                                onChange={(e) => setUpazila(e.target.value)}
                                disabled={!district}
                                className={`${fieldClass} disabled:opacity-60 disabled:cursor-not-allowed`}
                                required
                            >
                                <option disabled value="">{district ? 'Choose Upazila' : 'Select district first'}</option>
                                {filteredUpazilas.map(u => (
                                    <option key={u.id} value={u.name}>{u.name}</option>
                                ))}
                            </select>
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

                <Button type="submit" loading={loading} className="w-full mt-6">
                    Create Account
                </Button>

                <div className="text-center mt-6 pt-6 border-t border-base-300">
                    <p className="text-base-content/60">
                        Already have an account?{' '}
                        <Link className="text-red-600 hover:text-red-700 font-bold transition-colors" to="/login">
                            Sign In
                        </Link>
                    </p>
                </div>
            </form>
        </Card>
    );
};

export default RegisterForm;
