"use client";

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function ChatPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'private' | 'group'>('private');
  
  const canAccessGroup = user?.role === 'admin' || user?.role === 'manager';

  // Force tab to private if they shouldn't access group
  if (!canAccessGroup && activeTab === 'group') {
    setActiveTab('private');
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-in fade-in duration-500">
      <div className="flex justify-between items-center bg-white p-6 rounded-t-2xl shadow-sm border border-gray-100 border-b-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Messages</h1>
          <p className="text-gray-500 text-sm mt-1">Communicate with managers or members.</p>
        </div>
        
        {canAccessGroup && (
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('private')}
              className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${activeTab === 'private' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Private Msg
            </button>
            <button 
              onClick={() => setActiveTab('group')}
              className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${activeTab === 'group' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Group Chat 👑
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 bg-white rounded-b-2xl shadow-sm border border-gray-100 overflow-hidden flex">
        {/* Sidebar for Contacts (only relevant if private chat, or if we want to show online users) */}
        <div className="w-1/3 border-r border-gray-100 flex flex-col hidden md:flex">
          <div className="p-4 border-b border-gray-100">
            <input type="text" placeholder="Search contact..." className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {activeTab === 'private' ? (
              <>
                <div className="p-3 bg-indigo-50 rounded-xl cursor-pointer flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-200 text-indigo-700 rounded-full flex items-center justify-center font-bold">A</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Admin (Manager)</h4>
                    <p className="text-xs text-indigo-600">Online</p>
                  </div>
                </div>
                <div className="p-3 hover:bg-gray-50 rounded-xl cursor-pointer flex items-center gap-3 transition-colors">
                  <div className="w-10 h-10 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center font-bold">R</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Rahim</h4>
                    <p className="text-xs text-gray-500">Last seen 2h ago</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-3 bg-indigo-50 rounded-xl cursor-pointer flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">👥</div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Managers Group</h4>
                  <p className="text-xs text-indigo-600">3 online</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-gray-50/50">
          <div className="p-4 bg-white border-b border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-200 text-indigo-700 rounded-full flex items-center justify-center font-bold">
              {activeTab === 'private' ? 'A' : '👥'}
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{activeTab === 'private' ? 'Admin (Manager)' : 'Managers Restricted Group'}</h3>
              <p className="text-xs text-gray-500">
                {activeTab === 'private' ? 'Report issues or complain here' : 'Only Admins & Managers can see this'}
              </p>
            </div>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            <div className="flex justify-center">
              <span className="text-xs text-gray-400 font-medium bg-gray-100 px-3 py-1 rounded-full">Today</span>
            </div>
            
            <div className="flex gap-3 max-w-lg">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                <p className="text-sm text-gray-700">Hello, how can I help you today?</p>
                <span className="text-[10px] text-gray-400 mt-1 block">10:42 AM</span>
              </div>
            </div>

            <div className="flex gap-3 max-w-lg ml-auto flex-row-reverse">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="bg-indigo-600 p-3 rounded-2xl rounded-tr-none shadow-sm text-white">
                <p className="text-sm text-indigo-50">I wanted to report an issue with yesterday&apos;s meal count. It was recorded incorrectly.</p>
                <span className="text-[10px] text-indigo-200 mt-1 block text-right">10:45 AM</span>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>
              </button>
              <input type="text" placeholder="Type your message..." className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors" />
              <button className="bg-indigo-600 text-white p-2.5 rounded-full hover:bg-indigo-700 transition-colors shadow-sm">
                <svg className="w-5 h-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
