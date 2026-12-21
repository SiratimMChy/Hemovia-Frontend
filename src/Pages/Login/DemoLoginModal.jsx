import { FaUser, FaUserShield } from 'react-icons/fa';
import { Card, Button } from '../../Components/UI';
import { TYPOGRAPHY } from '../../styles/designSystem';

const getRoleBadgeClass = (role) => {
    if (role === 'admin') return 'bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/30';
    if (role === 'volunteer') return 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30';
    return 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/30';
};

const DemoLoginModal = ({ isOpen, onClose, loadingDemo, demoUsers, onDemoLogin }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <Card variant="elevated" className="w-full max-w-md border border-base-300 rounded-2xl">
                <div className="text-center mb-5">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-red-600 to-rose-600 rounded-2xl shadow-md mb-3">
                        <FaUser className="w-6 h-6 text-white" />
                    </div>
                    <h3 className={`text-xl font-black text-base-content mb-1 ${TYPOGRAPHY.fontFamily}`}>
                        Choose Demo User
                    </h3>
                    <p className="text-base-content/60 text-xs">
                        Select a read-only demo account to explore Hemovia.
                    </p>
                </div>

                <div className="space-y-2.5 mb-5 max-h-64 overflow-y-auto">
                    {loadingDemo ? (
                        <div className="flex justify-center py-8">
                            <span className="loading loading-spinner loading-md text-red-600"></span>
                        </div>
                    ) : demoUsers.length > 0 ? (
                        demoUsers.map((demoUser) => (
                            <button
                                key={demoUser._id}
                                type="button"
                                onClick={() => onDemoLogin(demoUser)}
                                className="w-full text-left p-3 border border-base-300 rounded-xl hover:border-red-500/60 hover:bg-base-200/70 cursor-pointer transition-all flex items-center justify-between gap-2.5"
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-9 h-9 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                                        {demoUser.role === 'admin' ? <FaUserShield size={15} /> : <FaUser size={14} />}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold text-base-content truncate">{demoUser.name}</p>
                                        <p className="text-xs text-base-content/60 truncate">{demoUser.email}</p>
                                    </div>
                                </div>
                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize shrink-0 ${getRoleBadgeClass(demoUser.role)}`}>
                                    {demoUser.role}
                                </span>
                            </button>
                        ))
                    ) : (
                        <div className="text-center py-8 text-sm text-base-content/60">
                            No demo users available
                        </div>
                    )}
                </div>

                <Button onClick={onClose} variant="secondary" className="w-full">
                    Cancel
                </Button>
            </Card>
        </div>
    );
};

export default DemoLoginModal;
