import React from "react";
import type { Expense } from "../App";

interface ExpenseListProps {
  expenses: Expense[];
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses }) => {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 shadow-2xl rounded-2xl p-8 w-full max-w-2xl border border-gray-100 hover:shadow-3xl transition-all duration-300">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Expenses
          </h2>
        </div>
        {expenses.length > 0 && (
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full">
            <span className="text-purple-700 font-semibold text-sm">
              {expenses.length} {expenses.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        )}
      </div>

      {expenses.length === 0 ? (
        /* Empty State */
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No expenses added yet!</h3>
          <p className="text-gray-500 mb-6">Start tracking your expenses by adding your first entry</p>
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full border border-purple-200">
            <svg className="w-4 h-4 text-purple-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <span className="text-purple-600 text-sm font-medium">Ready to track expenses</span>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Total Summary Card */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">Total Expenses</p>
                <p className="text-3xl font-bold">₹{totalAmount.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </div>

          {/* Expense List */}
          <div className="space-y-3">
            {expenses.map((expense, index) => (
              <div
                key={expense.id}
                className={`
                  group relative overflow-hidden
                  bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl p-5
                  hover:bg-white hover:shadow-lg hover:border-purple-200
                  transition-all duration-300 transform hover:-translate-y-1
                  ${index % 2 === 0 ? 'hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50' : 'hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50'}
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center flex-1">
                    {/* Expense Icon */}
                    <div className={`
                      w-10 h-10 rounded-lg flex items-center justify-center mr-4 transition-all duration-300
                      ${index % 3 === 0 ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-200' : ''}
                      ${index % 3 === 1 ? 'bg-green-100 text-green-600 group-hover:bg-green-200' : ''}
                      ${index % 3 === 2 ? 'bg-orange-100 text-orange-600 group-hover:bg-orange-200' : ''}
                    `}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    
                    {/* Expense Details */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 group-hover:text-gray-900 transition-colors duration-200">
                        {expense.title}
                      </h3>
                      <p className="text-sm text-gray-500 group-hover:text-gray-600">
                        Expense #{index + 1}
                      </p>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors duration-200">
                      ₹{expense.amount.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500">
                      {((expense.amount / totalAmount) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>

                {/* Hover Effect Line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300"></div>
              </div>
            ))}
          </div>

          {/* Quick Stats Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <p className="text-2xl font-bold text-blue-600">
                  ₹{expenses.length > 0 ? Math.round(totalAmount / expenses.length).toLocaleString() : 0}
                </p>
                <p className="text-sm text-gray-600 font-medium">Average per expense</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <p className="text-2xl font-bold text-purple-600">
                  ₹{expenses.length > 0 ? Math.max(...expenses.map(e => e.amount)).toLocaleString() : 0}
                </p>
                <p className="text-sm text-gray-600 font-medium">Highest expense</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseList;