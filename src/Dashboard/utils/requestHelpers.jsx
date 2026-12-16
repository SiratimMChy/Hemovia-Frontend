import { Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export const getStatusIcon = (status) => {
    switch (status) {
        case 'pending':
            return <AlertCircle className="w-4 h-4" />;
        case 'inprogress':
            return <Clock className="w-4 h-4" />;
        case 'done':
            return <CheckCircle className="w-4 h-4" />;
        case 'canceled':
            return <XCircle className="w-4 h-4" />;
        default:
            return <AlertCircle className="w-4 h-4" />;
    }
};

export const getStatusColor = (status) => {
    switch (status) {
        case 'pending':
            return 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30';
        case 'inprogress':
            return 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30';
        case 'done':
            return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30';
        case 'canceled':
            return 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30';
        default:
            return 'bg-slate-500/10 text-slate-700 dark:text-slate-400 border-slate-500/30';
    }
};
