"use client";

import React from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function BillingPage() {
  const { user } = useAuth();
  
  // Mock Data
  const totalExpense = 45000;
  const totalMeals = 1250;
  const mealRate = totalExpense / totalMeals;

  const members = [
    { id: 1, name: 'Ashim', meals: 60, initialDeposit: 2000, extraCharges: 0 },
    { id: 2, name: 'Rahim', meals: 45, initialDeposit: 2000, extraCharges: 150 },
    { id: 3, name: 'Karim', meals: 55, initialDeposit: 2500, extraCharges: 0 },
  ];

  const calculateMemberBill = (mealsCount: number, deposit: number, extra: number) => {
    const mealCost = mealsCount * mealRate;
    const totalDue = mealCost + extra;
    const balance = deposit - totalDue;
    return { mealCost, totalDue, balance };
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Auto Billing System</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time calculations for meal rates and individual balances.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 bg-gradient-to-br from-red-50 to-white">
          <h3 className="text-gray-600 font-medium">Total Mess Expense</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">৳ {totalExpense.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 bg-gradient-to-br from-blue-50 to-white">
          <h3 className="text-gray-600 font-medium">Total Mess Meals</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{totalMeals.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 bg-gradient-to-br from-indigo-50 to-white border-indigo-200">
          <h3 className="text-indigo-800 font-semibold uppercase tracking-wider text-sm">Current Meal Rate</h3>
          <div className="mt-2 flex items-baseline">
            <span className="text-4xl font-black text-indigo-700">৳ {mealRate.toFixed(2)}</span>
            <span className="ml-2 text-indigo-500 font-medium">/ meal</span>
          </div>
          <p className="text-xs text-indigo-400 mt-2">Formula: Total Expense ÷ Total Meals</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">Member Billing Breakdown</h2>
          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            Export PDF
          </button>
        </div>
        <div className="p-0 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <th className="px-6 py-4 font-medium">Member</th>
                <th className="px-6 py-4 font-medium text-center">Meals</th>
                <th className="px-6 py-4 font-medium text-right">Meal Cost</th>
                <th className="px-6 py-4 font-medium text-right">Extra Charges</th>
                <th className="px-6 py-4 font-medium text-right bg-gray-50">Total Bill</th>
                <th className="px-6 py-4 font-medium text-right">Deposit</th>
                <th className="px-6 py-4 font-bold text-right">Final Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {members.map((member) => {
                const { mealCost, totalDue, balance } = calculateMemberBill(member.meals, member.initialDeposit, member.extraCharges);
                const isMyBill = user?.name === member.name;
                
                return (
                  <tr key={member.id} className={`${isMyBill ? 'bg-indigo-50/30' : 'hover:bg-gray-50/50'} transition-colors`}>
                    <td className="px-6 py-4 text-gray-900 font-medium">
                      <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm font-bold">
                           {member.name.charAt(0)}
                         </div>
                         {member.name}
                         {isMyBill && <span className="ml-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-semibold">You</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-semibold text-gray-700">{member.meals}</td>
                    <td className="px-6 py-4 text-right text-gray-600">৳ {mealCost.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right text-gray-500">৳ {member.extraCharges.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-bold text-gray-900 bg-gray-50/50">৳ {totalDue.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right text-green-600 font-medium">৳ {member.initialDeposit.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex px-3 py-1 rounded-lg font-bold text-sm ${balance >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {balance >= 0 ? `+৳ ${balance.toFixed(2)}` : `-৳ ${Math.abs(balance).toFixed(2)}`}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
