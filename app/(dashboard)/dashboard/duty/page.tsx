"use client";

import React from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function DutyPage() {
  const { user } = useAuth();
  
  const schedule = [
    { day: 'Monday', date: '01 June', cooking: ['Ashim', 'Rahim'], cleaning: ['Karim'] },
    { day: 'Tuesday', date: '02 June', cooking: ['Karim', 'Ashim'], cleaning: ['Rahim'] },
    { day: 'Wednesday', date: '03 June', cooking: ['Rahim', 'Karim'], cleaning: ['Ashim'] },
    { day: 'Thursday', date: '04 June', cooking: ['Ashim', 'Rahim'], cleaning: ['Karim'] },
    { day: 'Friday', date: '05 June', cooking: ['Karim', 'Ashim'], cleaning: ['Rahim'] },
    { day: 'Saturday', date: '06 June', cooking: ['Special Menu'], cleaning: ['Maid'] },
    { day: 'Sunday', date: '07 June', cooking: ['Rahim', 'Karim'], cleaning: ['Ashim'] },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Duty Management</h1>
          <p className="text-gray-500 text-sm mt-1">Cooking and cleaning rotation schedule.</p>
        </div>
        
        {user?.role !== 'member' && (
          <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-md transition-all flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
            Edit Schedule
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            📅 Weekly Calendar View
          </h2>
          <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:ring-indigo-500 font-medium text-gray-700">
            <option>Current Week (1-7 June)</option>
            <option>Next Week (8-14 June)</option>
          </select>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-7 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {schedule.map((slot, index) => {
            const isToday = slot.date === '02 June';
            const isMyDuty = slot.cooking.includes(user?.name || '') || slot.cleaning.includes(user?.name || '');
            
            return (
              <div key={index} className={`p-4 flex flex-col ${isToday ? 'bg-indigo-50/50 relative' : ''}`}>
                {isToday && <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>}
                
                <div className="text-center mb-4">
                  <p className={`text-xs font-bold uppercase tracking-wider ${isToday ? 'text-indigo-600' : 'text-gray-500'}`}>{slot.day}</p>
                  <p className={`text-lg font-bold ${isToday ? 'text-indigo-900' : 'text-gray-900'}`}>{slot.date}</p>
                </div>
                
                <div className="flex-1 space-y-3">
                  <div className={`p-3 rounded-xl border ${isMyDuty && slot.cooking.includes(user?.name || '') ? 'bg-yellow-50 border-yellow-200 shadow-sm' : 'bg-gray-50 border-gray-100'}`}>
                    <div className="flex items-center gap-1 mb-2">
                      <span className="text-sm">👨‍🍳</span>
                      <span className="text-xs font-bold text-gray-500 uppercase">Cooking</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {slot.cooking.map(person => (
                        <span key={person} className={`text-xs font-semibold px-2 py-1 rounded-md ${person === user?.name ? 'bg-yellow-200 text-yellow-800' : 'bg-white text-gray-700 border border-gray-200'}`}>
                          {person}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className={`p-3 rounded-xl border ${isMyDuty && slot.cleaning.includes(user?.name || '') ? 'bg-blue-50 border-blue-200 shadow-sm' : 'bg-gray-50 border-gray-100'}`}>
                    <div className="flex items-center gap-1 mb-2">
                      <span className="text-sm">🧹</span>
                      <span className="text-xs font-bold text-gray-500 uppercase">Cleaning</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {slot.cleaning.map(person => (
                        <span key={person} className={`text-xs font-semibold px-2 py-1 rounded-md ${person === user?.name ? 'bg-blue-200 text-blue-800' : 'bg-white text-gray-700 border border-gray-200'}`}>
                          {person}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
