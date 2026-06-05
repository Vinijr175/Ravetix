"use client";

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function DashboardPayoutsPage() {
  const { events } = useApp();
  const [bankAccounts, setBankAccounts] = useState([
    { id: 1, name: "Guaranty Trust Bank", number: "****6782", prefix: "GTB" }
  ]);
  const [selectedBank, setSelectedBank] = useState("Guaranty Trust Bank");
  const [accountNumber, setAccountNumber] = useState("");

  const handleAddAccount = (e) => {
    e.preventDefault();
    if (!accountNumber) return;
    const prefix = selectedBank.split(" ").map(w => w[0]).join("");
    const newAcc = {
      id: Date.now(),
      name: selectedBank,
      number: "****" + accountNumber.slice(-4),
      prefix
    };
    setBankAccounts([...bankAccounts, newAcc]);
    setAccountNumber("");
    alert("Bank account linked successfully!");
  };

  const handleDeleteAccount = (id) => {
    if (confirm("Are you sure you want to remove this bank account?")) {
      setBankAccounts(bankAccounts.filter(acc => acc.id !== id));
    }
  };

  // Calculate live values
  const totalRevenue = events.reduce((acc, curr) => acc + curr.revenue, 0);

  return (
    <div className="space-y-gutter max-w-7xl mx-auto w-full">
      <header>
        <h2 className="font-headline-lg text-headline-lg text-on-surface">Payouts &amp; Financials</h2>
        <p className="font-body-md text-on-surface-variant">Manage your earnings, view history, and update payment methods.</p>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* Available Balance Card */}
        <div className="md:col-span-2 bg-surface-container-low border border-outline-variant p-md lg:p-lg rounded-xl flex flex-col justify-between relative overflow-hidden group hover:border-primary transition-all duration-300">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl transition-transform group-hover:scale-125"></div>
          <div>
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Available Balance</p>
            <h3 className="font-headline-xl text-headline-xl text-primary mt-sm">
              ₦{(totalRevenue * 0.96).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
          </div>
          <div className="mt-lg flex items-center gap-md">
            <div className="flex flex-col">
              <span className="font-label-sm text-on-surface-variant">Pending Clearance</span>
              <span className="font-headline-sm text-on-surface">₦145,000.00</span>
            </div>
            <div className="w-[1px] h-10 bg-outline-variant"></div>
            <div className="flex flex-col">
              <span className="font-label-sm text-on-surface-variant">Last Payout</span>
              <span className="font-headline-sm text-on-surface">₦850,000.00</span>
            </div>
          </div>
        </div>

        {/* Next Scheduled Payout Card */}
        <div className="bg-surface-container-high border border-outline-variant p-md rounded-xl flex flex-col justify-between">
          <div className="space-y-sm">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-tertiary p-2 bg-tertiary/10 rounded-lg">calendar_today</span>
              <span className="font-label-sm px-2 py-1 bg-primary/10 text-primary rounded-full">Automatic</span>
            </div>
            <p className="font-label-md text-on-surface-variant">Next Scheduled Payout</p>
            <h4 className="font-headline-md text-on-surface">October 28, 2024</h4>
          </div>
          <div className="mt-md pt-md border-t border-outline-variant">
            <p className="text-[11px] text-on-surface-variant mb-2 italic text-center">Funds are settled within 3-5 business days after processing.</p>
            <button className="w-full py-2 border border-outline text-on-surface font-label-md rounded-lg hover:bg-surface-bright transition-colors">Manage Schedule</button>
          </div>
        </div>

        {/* Payout History */}
        <div className="md:col-span-2 bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
          <div className="p-md flex items-center justify-between border-b border-outline-variant bg-surface-container-high">
            <h4 className="font-headline-sm text-on-surface">Payout History</h4>
            <button className="flex items-center gap-xs text-primary font-label-md hover:underline">
              View All <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          <div className="divide-y divide-outline-variant overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-container-high">
                <tr>
                  <th className="px-md py-sm font-label-md text-on-surface-variant">Reference</th>
                  <th className="px-md py-sm font-label-md text-on-surface-variant">Date</th>
                  <th className="px-md py-sm font-label-md text-on-surface-variant">Amount</th>
                  <th className="px-md py-sm font-label-md text-on-surface-variant text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-surface-container-high transition-colors">
                  <td className="px-md py-md font-body-sm text-on-surface">RP-7729-PAY</td>
                  <td className="px-md py-md font-body-sm text-on-surface-variant">Oct 14, 2024</td>
                  <td className="px-md py-md font-body-md text-on-surface">₦850,000.00</td>
                  <td className="px-md py-md text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-900/30 text-green-400 text-[10px] font-bold uppercase rounded">Completed</span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-high transition-colors">
                  <td className="px-md py-md font-body-sm text-on-surface">RP-6612-PAY</td>
                  <td className="px-md py-md font-body-sm text-on-surface-variant">Oct 01, 2024</td>
                  <td className="px-md py-md font-body-md text-on-surface">₦1,120,450.00</td>
                  <td className="px-md py-md text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-900/30 text-green-400 text-[10px] font-bold uppercase rounded">Completed</span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-high transition-colors">
                  <td className="px-md py-md font-body-sm text-on-surface">RP-5501-PAY</td>
                  <td className="px-md py-md font-body-sm text-on-surface-variant">Sep 15, 2024</td>
                  <td className="px-md py-md font-body-md text-on-surface">₦940,000.00</td>
                  <td className="px-md py-md text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-900/30 text-green-400 text-[10px] font-bold uppercase rounded">Completed</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bank Account Settings Section */}
        <div className="bg-surface-container border border-outline-variant p-md rounded-xl space-y-md">
          <h4 className="font-headline-sm text-on-surface">Bank Settings</h4>
          <p className="font-body-sm text-on-surface-variant">Manage where your funds are deposited.</p>
          
          <div className="space-y-sm">
            {bankAccounts.map(acc => (
              <div key={acc.id} className="p-sm bg-surface-container-lowest border border-outline-variant rounded-lg flex items-center justify-between gap-md">
                <div className="flex items-center gap-md">
                  <div className="w-12 h-12 flex items-center justify-center bg-on-surface-variant/10 rounded font-bold text-on-surface-variant">{acc.prefix}</div>
                  <div className="overflow-hidden">
                    <p className="font-label-md text-on-surface truncate">{acc.name}</p>
                    <p className="text-sm font-mono text-on-surface-variant">{acc.number}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleDeleteAccount(acc.id)}
                  className="material-symbols-outlined text-on-surface-variant hover:text-red-400"
                >
                  delete
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddAccount} className="pt-sm border-t border-outline-variant">
            <label className="block font-label-sm text-on-surface-variant mb-2 font-bold uppercase">ADD NEW ACCOUNT</label>
            <div className="space-y-sm">
              <div className="space-y-1">
                <label className="font-label-sm text-on-surface-variant">Select Bank</label>
                <select 
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded p-2 text-on-surface font-body-sm focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option>Guaranty Trust Bank</option>
                  <option>Access Bank</option>
                  <option>Zenith Bank</option>
                  <option>Kuda MFB</option>
                  <option>Standard Chartered</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-label-sm text-on-surface-variant">Account Number</label>
                <input 
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  required
                  maxLength={10}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded p-2 text-on-surface font-body-sm focus:ring-1 focus:ring-primary focus:outline-none" 
                  placeholder="0123456789" 
                  type="text"
                />
              </div>
              <button type="submit" className="w-full py-2 bg-primary text-on-primary font-label-md rounded-lg mt-md font-bold text-black hover:brightness-110">
                Link Bank Account
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Verification Status Banner */}
      <div className="bg-primary/10 border border-primary/20 p-md rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
          <div>
            <p className="font-label-md text-on-surface font-bold">KYC Tier 2 Verified</p>
            <p className="text-sm text-on-surface-variant">Your payout limit is currently ₦5,000,000 per transaction.</p>
          </div>
        </div>
        <button 
          onClick={() => alert("Upgrade request submitted!")}
          className="px-md py-2 border border-primary text-primary font-label-md rounded-lg hover:bg-primary/5 font-bold"
        >
          Upgrade Limit
        </button>
      </div>
    </div>
  );
}
