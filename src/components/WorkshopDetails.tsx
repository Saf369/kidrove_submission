import React from 'react';
import { Users, Clock, MonitorPlay, BadgeIndianRupee, CalendarDays } from 'lucide-react';

const DETAILS = [
  { icon: <Users className="w-6 h-6 text-teal-500" />,           label: 'Age Group',  value: '8 – 14 Years' },
  { icon: <Clock className="w-6 h-6 text-orange-400" />,          label: 'Duration',   value: '4 Weeks' },
  { icon: <MonitorPlay className="w-6 h-6 text-indigo-500" />,    label: 'Mode',       value: 'Online (Live)' },
  { icon: <BadgeIndianRupee className="w-6 h-6 text-teal-500" />, label: 'Fee',        value: '₹2,999' },
  { icon: <CalendarDays className="w-6 h-6 text-orange-400" />,   label: 'Start Date', value: '15 July 2026' },
];

const WorkshopDetails: React.FC = () => (
  <section id="ws-details" className="py-16 bg-white">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <span className="inline-block bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
          📋 Program Info
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900" style={{ fontFamily:"'Nunito',sans-serif" }}>
          Workshop Details
        </h2>
        <div className="w-14 h-1.5 bg-teal-400 rounded-full mx-auto mt-3" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {DETAILS.map((d, i) => (
          <div key={i}
            className="flex flex-col items-center text-center gap-3 p-5 rounded-2xl bg-teal-50 border border-teal-100 hover:shadow-lg transition-all duration-300 cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
              {d.icon}
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{d.label}</p>
            <p className="text-sm font-black text-gray-800 leading-snug" style={{ fontFamily:"'Nunito',sans-serif" }}>
              {d.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WorkshopDetails;
