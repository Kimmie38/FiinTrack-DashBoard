import React from 'react';
import type { NextPage } from 'next';

interface Transaction {
  id: string;
  date: string;
  remark: string;
  amount: number;
  currency: string;
  type: 'Credit' | 'Debit';
}

interface DashboardSummary {
  totalBalance: number;
  totalCredits: number;
  totalDebits: number;
  transactionCount: number;
  balanceChange: number;
  creditsChange: number;
  debitsChange: number;
  transactionChange: number;
}

const Table: NextPage = () => {

  const summary: DashboardSummary = {
    totalBalance: 12345,
    totalCredits: 7890,
    totalDebits: 4455,
    transactionCount: 150,
    balanceChange: 5,
    creditsChange: 3,
    debitsChange: -2,
    transactionChange: 10,
  };

  const transactions: Transaction[] = [
    { id: '1', date: '2023-10-01', remark: 'Salary', amount: 3000, currency: 'USD', type: 'Credit' },
    { id: '2', date: '2023-10-02', remark: 'Groceries', amount: -150, currency: 'USD', type: 'Debit' },
    { id: '3', date: '2023-10-03', remark: 'Gym Membership', amount: -50, currency: 'USD', type: 'Debit' },
    { id: '4', date: '2023-10-04', remark: 'Dinner', amount: -40, currency: 'USD', type: 'Debit' },
    { id: '5', date: '2023-10-05', remark: 'Movie Tickets', amount: -30, currency: 'USD', type: 'Debit' },
    { id: '6', date: '2023-10-06', remark: 'Rent', amount: -1200, currency: 'USD', type: 'Debit' },
    { id: '7', date: '2023-10-07', remark: 'Utilities', amount: -90, currency: 'USD', type: 'Debit' },
    { id: '8', date: '2023-10-08', remark: 'Car Payment', amount: -400, currency: 'USD', type: 'Debit' },
    { id: '9', date: '2023-10-09', remark: 'Insurance', amount: -200, currency: 'USD', type: 'Debit' },
  ];

  return (
    <main className="min-h-screen bg-white p-4 sm:p-6">
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { title: 'Total Balance', value: `$${summary.totalBalance.toLocaleString()}`, change: summary.balanceChange },
          { title: 'Total Credits', value: `$${summary.totalCredits.toLocaleString()}`, change: summary.creditsChange },
          { title: 'Total Debits', value: `$${summary.totalDebits.toLocaleString()}`, change: summary.debitsChange },
          { title: 'Transactions', value: summary.transactionCount.toString(), change: summary.transactionChange },
        ].map((card, idx) => (
          <div key={idx} className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-bold text-black">{card.title}</h2>
              <span className="text-gray-400">...</span>
            </div>
            <p className="text-2xl font-semibold mt-2 text-black">{card.value}</p>
            <p className={`text-sm mt-1 text-[#3E7383]`}>
              {card.change >= 0 ? `+${card.change}%` : `${card.change}%`}
            </p>
          </div>
        ))}
      </section>
      <section className="bg-white rounded-xl border border-white overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead className="bg-white border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-500">Date</th>
              <th className="text-left px-4 py-3 font-medium text-gray-500">Remark</th>
              <th className="text-left px-4 py-3 font-medium text-gray-500">Amount</th>
              <th className="text-left px-4 py-3 font-medium text-gray-500">Currency</th>
              <th className="text-left px-4 py-3 font-medium text-gray-500">Type</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-b last:border-0 border-gray-100">
                <td className="px-4 py-3 text-black">{tx.date}</td>
                <td className="px-4 py-3 text-black">{tx.remark}</td>
                <td className="px-4 py-3 !text-black">
                  {tx.amount < 0 ? `-$${Math.abs(tx.amount)}` : `$${tx.amount}`}
                </td>
                <td className="px-4 py-3 !text-black">{tx.currency}</td>
                <td className="px-4 py-3 !text-black">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-black`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full mr-1 ${
                        tx.type === 'Credit' ? 'bg-green-500' : 'bg-red-500'
                      }`}
                    ></span>
                    {tx.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default Table;
