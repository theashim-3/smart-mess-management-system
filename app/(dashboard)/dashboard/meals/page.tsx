"use client";

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function MealsPage() {
  const { user } = useAuth();
  
  // Mock Data
  const [meals, setMeals] = useState([
    { id: 1, date: '02 June 2026', memberName: 'Ashim', dayMealCount: 1, nightMealCount: 1, totalMeals: 2 },
    { id: 2, date: '02 June 2026', memberName: 'Rahim', dayMealCount: 1, nightMealCount: 0, totalMeals: 1 },
    { id: 3, date: '01 June 2026', memberName: 'Ashim', dayMealCount: 1, nightMealCount: 1, totalMeals: 2 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMeal, setNewMeal] = useState({ memberName: '', dayMealCount: 1, nightMealCount: 1 });

  const handleSaveMeal = () => {
    const totalMeals = Number(newMeal.dayMealCount) + Number(newMeal.nightMealCount);
    setMeals([
      { id: Date.now(), date: new Date().toISOString().split('T')[0], memberName: newMeal.memberName, dayMealCount: newMeal.dayMealCount, nightMealCount: newMeal.nightMealCount, totalMeals },
      ...meals
    ]);
    setIsModalOpen(false);
    setNewMeal({ memberName: '', dayMealCount: 1, nightMealCount: 1 });
  };

  const totalMonthlyMeals = meals.reduce((sum, meal) => sum + meal.totalMeals, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Meal System</h1>
          <p className="text-gray-500 text-sm mt-1">Track day and night meals for all members.</p>
        </div>
        
        {user?.role !== 'member' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-md transition-all flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            Update Meals
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Your Meals (This Month)</h3>
          <p className="text-3xl font-bold text-indigo-600 mt-2">
            {meals.filter(m => m.memberName === user?.name || m.memberName === 'Ashim').reduce((sum, m) => sum + m.totalMeals, 0)}
          </p>
        </div>
        {user?.role !== 'member' && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium">Total Mess Meals (This Month)</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">{totalMonthlyMeals}</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-0 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Member Name</th>
                <th className="px-6 py-4 font-medium text-center">Day Meal</th>
                <th className="px-6 py-4 font-medium text-center">Night Meal</th>
                <th className="px-6 py-4 font-bold text-center text-indigo-600">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {meals.map((meal) => (
                <tr key={meal.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-gray-900">{meal.date}</td>
                  <td className="px-6 py-4 text-gray-900 font-medium">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                        {meal.memberName.charAt(0)}
                      </div>
                      {meal.memberName}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${meal.dayMealCount > 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {meal.dayMealCount}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                     <span className={`px-2 py-1 rounded text-xs font-semibold ${meal.nightMealCount > 0 ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                      {meal.nightMealCount}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-lg text-gray-900">{meal.totalMeals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/80">
              <h2 className="text-xl font-bold text-gray-900">Update Meal Input</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Member Name</label>
                <select 
                  value={newMeal.memberName} 
                  onChange={(e) => setNewMeal({...newMeal, memberName: e.target.value})}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select Member</option>
                  <option value="Ashim">Ashim</option>
                  <option value="Rahim">Rahim</option>
                  <option value="Karim">Karim</option>
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Day Meal</label>
                  <input 
                    type="number" 
                    min="0"
                    value={newMeal.dayMealCount} 
                    onChange={(e) => setNewMeal({...newMeal, dayMealCount: Number(e.target.value)})}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Night Meal</label>
                  <input 
                    type="number" 
                    min="0"
                    value={newMeal.nightMealCount} 
                    onChange={(e) => setNewMeal({...newMeal, nightMealCount: Number(e.target.value)})}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>
              </div>

              <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 mt-4 flex justify-between items-center">
                <span className="text-sm font-semibold text-indigo-900">Total Meals</span>
                <span className="text-2xl font-bold text-indigo-700">
                  {Number(newMeal.dayMealCount) + Number(newMeal.nightMealCount) || 0}
                </span>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end space-x-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100">Cancel</button>
              <button onClick={handleSaveMeal} disabled={!newMeal.memberName} className="px-4 py-2 bg-indigo-600 rounded-xl text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50">Save Meals</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
