import { sendPasswordResetEmail } from 'firebase/auth';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import auth from '../Firebase/firebase.config';
import { toast } from 'react-toastify';
import { FaEnvelope, FaKey, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { ArrowLeft } from 'lucide-react';
import { Card, Button, Input } from '../Components/UI';
import { TYPOGRAPHY, SPACING } from '../styles/designSystem';
import { getAuthErrorMessage } from '../utils/authErrorMessage';

const ForgetPassword = () => {
    const { email: paramEmail } = useParams();
    const [email, setEmail] = useState(paramEmail || '');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const emailValue = email.trim();
        if (!emailValue) {
            toast.error('Please enter your email address');
            return;
        }
        setLoading(true);
        sendPasswordResetEmail(auth, emailValue)
            .then(() => {
                toast.success('Password reset email sent! Please check your inbox.');
                setSent(true);
            })
            .catch((error) => {
                console.log(error);
                toast.error(getAuthErrorMessage(error, 'Failed to send reset link. Please try again.'));
            })
            .finally(() => setLoading(false));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-base-100 to-rose-50 dark:from-base-200 dark:via-base-100 dark:to-base-200 flex items-center justify-center px-4 py-10">
            <title>Reset Password | Hemovia</title>
            <div className="w-full max-w-lg">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 bg-base-200 border-2 border-red-100 dark:border-red-900/50 px-4 py-1.5 rounded-full mb-3 shadow-sm">
                        <FaKey className="text-red-600 dark:text-red-400" size={12} />
                        <span className="text-red-600 dark:text-red-400 font-bold text-xs uppercase tracking-wider">
                            Account Recovery
                        </span>
                    </div>
                    <h1 className={`${TYPOGRAPHY.heading.h1} ${SPACING.marginMd} tracking-tight`}>
                        Reset <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Password</span>
                    </h1>
                    <p className={TYPOGRAPHY.body.large}>
                        Enter your registered email address to receive a password reset link
                    </p>
                </div>

                <Card variant="elevated">
                    <div className="flex justify-end mb-3">
                        <Link to="/" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-base-content/65 hover:text-red-600 hover:bg-base-200 transition-colors whitespace-nowrap">
                            <ArrowLeft size={13} />
                            <span>Back to Home</span>
                        </Link>
                    </div>
                    {sent ? (
                        <div className="text-center space-y-4 py-2">
                            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <FaCheckCircle size={24} />
                            </div>
                            <h2 className="text-xl font-bold text-base-content">Check your inbox</h2>
                            <p className="text-sm text-base-content/70 leading-relaxed">
                                We sent a reset link to <span className="font-semibold text-base-content break-all">{email.trim()}</span>. Open your email app (Gmail, Outlook, Yahoo) and follow the link.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                                <a href="https://mail.google.com" target="_blank" rel="noreferrer" className="btn bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 rounded-xl flex-1 font-bold">
                                    Open Gmail
                                </a>
                                <button type="button" onClick={() => setSent(false)} className="btn btn-outline border-base-300 hover:bg-base-300 text-base-content rounded-xl flex-1 font-semibold">
                                    Send Again
                                </button>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <fieldset className="space-y-6">
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    label="Email Address"
                                    placeholder="Enter your registered email"
                                    icon={FaEnvelope}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                    required
                                />
                                <Button type="submit" loading={loading} className="w-full">
                                    Send Reset Link
                                </Button>
                            </fieldset>
                        </form>
                    )}

                    <div className="text-center mt-6 pt-6 border-t border-base-300">
                        <p className="text-base-content/60">
                            Remember your password?{' '}
                            <Link className="text-red-600 hover:text-red-700 font-bold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap" to="/login">
                                <FaArrowLeft className="text-xs" /> Back to Login
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ForgetPassword;
