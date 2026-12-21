import { MdBloodtype } from 'react-icons/md';
import { MapPin, ShieldCheck, QrCode } from 'lucide-react';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1615461066159-fea0960485d5?q=80&w=2016&auto=format&fit=crop';

const HIGHLIGHTS = [
    {
        icon: <MapPin size={16} className="text-white" />,
        title: 'Location-Based Requests',
        desc: 'Filter urgent needs by blood group, district, and upazila.',
    },
    {
        icon: <ShieldCheck size={16} className="text-white" />,
        title: 'Tracked Request Pipeline',
        desc: 'Follow every donation request from pending to completed.',
    },
    {
        icon: <QrCode size={16} className="text-white" />,
        title: 'Shareable Emergency Posters',
        desc: 'Export bilingual BN/EN posters with scannable signup QR codes.',
    },
];

const AuthBrandPanel = ({ heading, subtext }) => {
    return (
        <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-8 xl:p-10 text-white overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-rose-800">
            <img
                src={HERO_IMAGE}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity pointer-events-none"
            />
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-rose-400/20 blur-3xl pointer-events-none"></div>

            <div className="relative flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-white text-red-600 flex items-center justify-center shadow-lg shrink-0">
                    <MdBloodtype size={22} />
                </div>
                <span className="text-xl font-black tracking-tight">Hemovia</span>
            </div>

            <div className="relative space-y-6 my-8">
                <div className="space-y-2.5">
                    <h2 className="text-2xl xl:text-3xl font-black leading-tight tracking-tight">
                        {heading}
                    </h2>
                    <p className="text-sm text-red-50/90 leading-relaxed">
                        {subtext}
                    </p>
                </div>

                <div className="space-y-3">
                    {HIGHLIGHTS.map(({ icon, title, desc }) => (
                        <div key={title} className="flex items-start gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-xs border border-white/15">
                            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                                {icon}
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-bold leading-snug">{title}</p>
                                <p className="text-[11px] text-red-50/80 leading-snug mt-0.5">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <p className="relative text-xs font-medium text-red-100/80">
                100% Voluntary Donation • Selling Blood is Prohibited
            </p>
        </div>
    );
};

export default AuthBrandPanel;
