import React from 'react';
import { MdBloodtype } from 'react-icons/md';
import { Calendar, ShieldCheck } from 'lucide-react';

const AdminAnalytics = ({ requestStats, totalRequests, totalUsers, userData }) => {
  const getPercent = (count) => (totalRequests > 0 ? Math.round((count / totalRequests) * 100) : 0);
  const successRate = totalRequests > 0 ? Math.round(((requestStats.done || 0) / totalRequests) * 100) : 0;

  const statuses = [
    { label: 'Pending', count: requestStats.pending || 0, color: 'bg-amber-500' },
    { label: 'In Progress', count: requestStats.inprogress || 0, color: 'bg-blue-500' },
    { label: 'Completed', count: requestStats.done || 0, color: 'bg-emerald-500' },
    { label: 'Canceled', count: requestStats.canceled || 0, color: 'bg-rose-500' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Request Status Breakdown */}
      <div className="bg-base-200 border border-base-300 rounded-2xl p-3 sm:p-5 shadow-xs min-w-0">
        <h3 className="text-sm sm:text-base font-bold text-base-content mb-4 flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-red-500/10 text-red-600 flex items-center justify-center shrink-0">
            <MdBloodtype size={15} />
          </div>
          <span>Platform Request Distribution</span>
        </h3>

        <div className="space-y-3">
          {statuses.map(({ label, count, color }) => (
            <div key={label}>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="flex items-center gap-2 text-base-content">
                  <span className={`w-2 h-2 rounded-full ${color}`}></span>
                  {label}
                </span>
                <span className="text-base-content/70 font-semibold">
                  {count} ({getPercent(count)}%)
                </span>
              </div>
              <div className="w-full bg-base-300 rounded-full h-2 overflow-hidden">
                <div
                  className={`${color} h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${getPercent(count)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Overview & Platform Health */}
      <div className="bg-base-200 border border-base-300 rounded-2xl p-3 sm:p-5 shadow-xs flex flex-col justify-between min-w-0">
        <h3 className="text-sm sm:text-base font-bold text-base-content mb-3 flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-lg bg-red-500/10 text-red-600 flex items-center justify-center shrink-0">
            <Calendar size={14} />
          </div>
          <span className="break-words">System & Health Overview</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center py-2">
          <div className="bg-base-100 p-2 sm:p-3 rounded-xl border border-base-300 min-w-0">
            <span className="text-[11px] text-base-content/60 block mb-0.5 break-words">Donors</span>
            <span className="text-lg sm:text-xl font-black text-base-content">{totalUsers || 0}</span>
          </div>
          <div className="bg-base-100 p-2 sm:p-3 rounded-xl border border-base-300 min-w-0">
            <span className="text-[11px] text-base-content/60 block mb-0.5 break-words">Success</span>
            <span className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400">
              {successRate}%
            </span>
          </div>
          <div className="bg-base-100 p-2 sm:p-3 rounded-xl border border-base-300 col-span-2 sm:col-span-1 min-w-0">
            <span className="text-[11px] text-base-content/60 block mb-0.5 break-words">Saved</span>
            <span className="text-lg sm:text-xl font-black text-red-600 dark:text-red-400">
              {requestStats.done || 0}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-base-300 flex flex-wrap items-center justify-between gap-2 text-xs text-base-content/70">
          <span className="flex items-center gap-1.5 font-medium min-w-0">
            <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
            <span className="break-words">System Administrator</span>
          </span>
          <span className="badge badge-sm bg-red-600 text-white font-bold h-auto py-0.5 whitespace-nowrap shrink-0">
            {userData?.bloodGroup ? `${userData.bloodGroup} Admin` : 'Hemovia Admin'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
