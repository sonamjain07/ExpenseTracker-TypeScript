import React from "react";

type ExpenseProps = {
  title: string;
  amount: number;
  date: string;
};

const ExpenseItem: React.FC<ExpenseProps> = ({ title, amount, date }) => {
  // Generate consistent colors based on title hash
  const getColorScheme = (title: string) => {
    const hash = title.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    const schemes = [
      {
        bg: 'from-blue-50 to-indigo-50',
        icon: 'bg-blue-100 text-blue-600',
        accent: 'text-blue-600',
        border: 'border-blue-200',
        hover: 'hover:from-blue-100 hover:to-indigo-100'
      },
      {
        bg: 'from-purple-50 to-pink-50',
        icon: 'bg-purple-100 text-purple-600',
        accent: 'text-purple-600',
        border: 'border-purple-200',
        hover: 'hover:from-purple-100 hover:to-pink-100'
      },
      {
        bg: 'from-green-50 to-emerald-50',
        icon: 'bg-green-100 text-green-600',
        accent: 'text-green-600',
        border: 'border-green-200',
        hover: 'hover:from-green-100 hover:to-emerald-100'
      },
      {
        bg: 'from-orange-50 to-red-50',
        icon: 'bg-orange-100 text-orange-600',
        accent: 'text-orange-600',
        border: 'border-orange-200',
        hover: 'hover:from-orange-100 hover:to-red-100'
      },
      {
        bg: 'from-teal-50 to-cyan-50',
        icon: 'bg-teal-100 text-teal-600',
        accent: 'text-teal-600',
        border: 'border-teal-200',
        hover: 'hover:from-teal-100 hover:to-cyan-100'
      }
    ];
    return schemes[hash % schemes.length];
  };

  const colorScheme = getColorScheme(title);

  // Format date if provided
  const formatDate = (dateString: string) => {
    if (!dateString) return new Date().toLocaleDateString();
    return new Date(dateString).toLocaleDateString();
  };

  // Get category icon based on title keywords
  const getCategoryIcon = (title: string) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('food') || lowerTitle.includes('restaurant') || lowerTitle.includes('meal')) {
      return (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
      );
    } else if (lowerTitle.includes('transport') || lowerTitle.includes('car') || lowerTitle.includes('fuel')) {
      return (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2v0a2 2 0 01-2-2v0a2 2 0 01-2-2H8z" />
      );
    } else if (lowerTitle.includes('shopping') || lowerTitle.includes('clothes') || lowerTitle.includes('buy')) {
      return (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      );
    } else if (lowerTitle.includes('bill') || lowerTitle.includes('utility') || lowerTitle.includes('electric')) {
      return (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      );
    } else {
      return (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      );
    }
  };

  return (
    <div className={`
      group relative overflow-hidden
      flex justify-between items-center
      bg-gradient-to-r ${colorScheme.bg} ${colorScheme.hover}
      backdrop-blur-sm border ${colorScheme.border}
      shadow-lg hover:shadow-xl
      rounded-2xl p-6 mb-4
      transition-all duration-300 transform
      hover:-translate-y-1 hover:scale-[1.02]
      cursor-pointer
    `}>
      {/* Left Section */}
      <div className="flex items-center flex-1">
        {/* Category Icon */}
        <div className={`
          w-14 h-14 ${colorScheme.icon} rounded-xl
          flex items-center justify-center mr-5
          shadow-sm group-hover:shadow-md
          transition-all duration-300 group-hover:scale-110
        `}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {getCategoryIcon(title)}
          </svg>
        </div>

        {/* Expense Details */}
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-200 mb-1">
            {title}
          </h2>
          <div className="flex items-center space-x-3">
            <div className="flex items-center text-sm text-gray-600 group-hover:text-gray-700">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(date)}
            </div>
            <div className={`
              px-3 py-1 rounded-full text-xs font-semibold
              ${colorScheme.icon} opacity-70 group-hover:opacity-100
              transition-opacity duration-200
            `}>
              Expense
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Amount */}
      <div className="text-right ml-4">
        <div className="flex items-center justify-end mb-1">
          <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-red-200 transition-colors duration-200">
            <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-600 group-hover:text-red-700 transition-colors duration-200">
              ₹{amount.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 group-hover:text-gray-600">
              Amount
            </div>
          </div>
        </div>
      </div>

      {/* Animated Border Effect */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/50 transition-all duration-300"></div>
      
      {/* Subtle Gradient Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none"></div>

      {/* Bottom Accent Line */}
      <div className={`
        absolute bottom-0 left-0 w-0 h-1 
        bg-gradient-to-r ${colorScheme.bg.replace('50', '400')} 
        group-hover:w-full transition-all duration-300
      `}></div>
    </div>
  );
};

export default ExpenseItem;