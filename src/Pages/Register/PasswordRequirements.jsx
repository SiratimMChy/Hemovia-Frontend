import { CheckCircle2 } from 'lucide-react';

const REQUIREMENTS = [
    'At least 6 characters',
    'One uppercase letter (A-Z)',
    'One lowercase letter (a-z)',
];

const PasswordRequirements = () => {
    return (
        <div className="bg-base-200/70 border border-base-300 rounded-xl px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-base-content/70 font-medium">
                {REQUIREMENTS.map((text) => (
                    <span key={text} className="inline-flex items-center gap-1.5">
                        <CheckCircle2 size={12} className="text-red-500 shrink-0" />
                        <span>{text}</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default PasswordRequirements;
