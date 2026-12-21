import { UserRoundPlus, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const MyRequestStatCards = ({ totalRequests, myRequests }) => {
    const cards = [
        {
            title: 'Total Requests',
            value: totalRequests,
            subtext: 'All matching',
            icon: <UserRoundPlus size={15} className="text-white sm:w-4 sm:h-4" />,
            gradient: 'from-red-500 to-red-600 shadow-red-500/20',
        },
        {
            title: 'Completed',
            value: myRequests.filter((r) => r.donation_status === 'done').length,
            subtext: 'On this page',
            icon: <CheckCircle size={15} className="text-white sm:w-4 sm:h-4" />,
            gradient: 'from-emerald-500 to-emerald-600 shadow-emerald-500/20',
        },
        {
            title: 'Pending',
            value: myRequests.filter((r) => r.donation_status === 'pending').length,
            subtext: 'On this page',
            icon: <AlertCircle size={15} className="text-white sm:w-4 sm:h-4" />,
            gradient: 'from-amber-500 to-amber-600 shadow-amber-500/20',
        },
        {
            title: 'In Progress',
            value: myRequests.filter((r) => r.donation_status === 'inprogress').length,
            subtext: 'On this page',
            icon: <Clock size={15} className="text-white sm:w-4 sm:h-4" />,
            gradient: 'from-blue-500 to-blue-600 shadow-blue-500/20',
        },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {cards.map(({ title, value, subtext, icon, gradient }) => (
                <div
                    key={title}
                    className="bg-base-200 border border-base-300 rounded-2xl p-3 sm:p-4 lg:p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between min-w-0"
                >
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br ${gradient} text-white flex items-center justify-center shrink-0 shadow-sm mb-2`}>
                        {icon}
                    </div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-black text-base-content leading-tight">
                        {value}
                    </div>
                    <div className="mt-1">
                        <p className="text-xs sm:text-sm font-bold text-base-content leading-tight">{title}</p>
                        <p className="text-[10px] sm:text-xs text-base-content/50 mt-0.5 leading-tight">{subtext}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MyRequestStatCards;
