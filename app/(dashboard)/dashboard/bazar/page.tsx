"use client";

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function BazarPage() {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bazarItems, setBazarItems] = useState([{ name: '', quantity: '', unitPrice: '', totalPrice: 0 }]);

  // Mock Data for Date-wise view
  const historicalBazar = [
    {
      date: '02 June 2026',
      items: [
        { name: 'Rice (Miniket)', quantity: '10 kg', unitPrice: 65, totalPrice: 650 },
        { name: 'Beef', quantity: '2 kg', unitPrice: 750, totalPrice: 1500 },
        { name: 'Onion', quantity: '1 kg', unitPrice: 80, totalPrice: 80 },
      ],
      total: 2230,
      receiptUrl: '#',
      verified: true
    },
    {
      date: '01 June 2026',
      items: [
        { name: 'Soyabean Oil', quantity: '5 L', unitPrice: 165, totalPrice: 825 },
        { name: 'Egg', quantity: '30 pcs', unitPrice: 12, totalPrice: 360 },
      ],
      total: 1185,
      receiptUrl: null,
      verified: true
    }
  ];

  const handleAddItem = () => {
    setBazarItems([...bazarItems, { name: '', quantity: '', unitPrice: '', totalPrice: 0 }]);
  };

  const handleItemChange = (index: number, field: string, value: string) => {
    const newItems = [...bazarItems];
    newItems[index] = { ...newItems[index], [field]: value };
    
    // Auto calculation
    if (field === 'unitPrice' || field === 'quantity') {
      const q = parseFloat(newItems[index].quantity) || 0;
      const p = parseFloat(newItems[index].unitPrice) || 0;
      // We assume quantity is just a number for calculation simplicity in UI here, 
      // but in real life it might have units. For this demo, let's just multiply if they are numbers.
      newItems[index].totalPrice = q * p;
    }
    
    setBazarItems(newItems);
  };

  const totalFormExpense = bazarItems.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Bazar Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage daily shopping, receipts, and total expenses.</p>
        </div>
        
        {user?.role !== 'member' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-md transition-all flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            Add Daily Bazar
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <input 
            type="text" 
            placeholder="Search items..." 
            className="pl-10 w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow bg-white" 
          />
        </div>
        <input 
          type="date" 
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" 
        />
        <select className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
          <option>Current Month</option>
          <option>Previous Month</option>
        </select>
      </div>

      {/* Date-wise Groups */}
      <div className="space-y-6">
        {historicalBazar.map((day, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-sm">📅</div>
                <h3 className="font-bold text-gray-900">{day.date}</h3>
                {day.verified && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Verified
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4">
                {day.receiptUrl && (
                  <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>
                    View Receipt
                  </button>
                )}
                <div className="bg-indigo-50 px-4 py-1.5 rounded-lg border border-indigo-100">
                  <span className="text-sm text-indigo-600 font-medium">Total: </span>
                  <span className="font-bold text-indigo-900 text-lg">৳ {day.total}</span>
                </div>
              </div>
            </div>
            
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                    <th className="px-6 py-4 font-medium">Item Name</th>
                    <th className="px-6 py-4 font-medium">Quantity</th>
                    <th className="px-6 py-4 font-medium">Unit Price</th>
                    <th className="px-6 py-4 text-right font-medium">Total Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {day.items.map((item, i) => (
                    <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 text-gray-900 font-medium">{item.name}</td>
                      <td className="px-6 py-4 text-gray-600">{item.quantity}</td>
                      <td className="px-6 py-4 text-gray-600">৳ {item.unitPrice}</td>
                      <td className="px-6 py-4 text-right text-gray-900 font-bold">৳ {item.totalPrice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* Add Bazar Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/80">
              <h2 className="text-xl font-bold text-gray-900">Add Daily Bazar</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {/* Date Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
                <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full md:w-auto" />
              </div>

              {/* Item Breakdown */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <label className="block text-sm font-semibold text-gray-700">Item Breakdown</label>
                </div>
                
                <div className="space-y-3">
                  {bazarItems.map((item, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row gap-3 items-start md:items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <div className="flex-1 w-full">
                        <input type="text" placeholder="Item Name (e.g., Rice)" value={item.name} onChange={(e) => handleItemChange(idx, 'name', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500" />
                      </div>
                      <div className="w-full md:w-24">
                        <input type="number" placeholder="Qty" value={item.quantity} onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500" />
                      </div>
                      <div className="w-full md:w-32">
                        <input type="number" placeholder="Unit Price (৳)" value={item.unitPrice} onChange={(e) => handleItemChange(idx, 'unitPrice', e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500" />
                      </div>
                      <div className="w-full md:w-32 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-bold text-gray-700 text-right">
                        ৳ {item.totalPrice}
                      </div>
                      {bazarItems.length > 1 && (
                         <button onClick={() => setBazarItems(bazarItems.filter((_, i) => i !== idx))} className="text-red-500 hover:text-red-700 p-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                         </button>
                      )}
                    </div>
                  ))}
                </div>
                
                <button onClick={handleAddItem} className="mt-3 text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                  Add Another Item
                </button>
              </div>

              {/* Receipt Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Receipt Upload (Optional)</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="space-y-1 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="flex text-sm text-gray-600 justify-center">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
              <div>
                <span className="text-sm text-gray-500">Total Expense:</span>
                <span className="ml-2 text-xl font-bold text-indigo-700">৳ {totalFormExpense}</span>
              </div>
              <div className="flex space-x-3">
                <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
                  Cancel
                </button>
                <button className="px-5 py-2.5 bg-indigo-600 rounded-xl text-sm font-semibold text-white hover:bg-indigo-700 shadow-md transition-all">
                  Save Bazar Entry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
