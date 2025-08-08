"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { MdSearch, MdGridView } from 'react-icons/md';
import { HiOutlineDotsHorizontal } from 'react-icons/hi';
import { IoIosArrowDown } from 'react-icons/io';
import First from '../assets/First.png';
import Second from '../assets/Second.png';
import Third from '../assets/Third.png';
import Fourth from '../assets/Fourth.png';

const Header: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions'>('overview');

  return (
    <header className="px-4 sm:px-6 py-4 border-b bg-white flex flex-col gap-4">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          Wallet Ledger
          <div className="flex items-center gap-1">
            <IoIosArrowDown className="text-gray-600" />
            <span className="inline-block text-xs sm:text-sm font-medium bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              Active
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 text-gray-600 text-xl">
          <MdSearch className="cursor-pointer hover:text-gray-800" />
          <MdGridView className="cursor-pointer hover:text-gray-800" />
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <Image src={First} alt="User" className="w-full h-full object-cover" unoptimized />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex -space-x-2">
            {[First, Second, Third, Fourth].map((img, i) => (
              <Image
                key={i}
                src={img}
                alt={`Avatar ${i}`}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white"
                unoptimized
              />
            ))}
          </div>
          <span className="text-sm text-gray-700">Ava, Liam, Noah +12</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#4B8B9F] text-black text-xs sm:text-sm rounded-full hover:bg-blue-700">
            Share
          </button>
          <button
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200"
            aria-label="Menu"
          >
            <HiOutlineDotsHorizontal className="text-lg sm:text-xl text-gray-600" />
          </button>
        </div>
      </div>
<nav className="flex overflow-x-auto border-b pt-2 relative">
  {['overview', 'transactions'].map((tab) => (
    <button
      key={tab}
      className={`relative mr-4 pb-2 border-b-2 ${
        activeTab === tab ? 'border-blue-600' : 'border-transparent'
      } text-gray-500 font-medium text-sm whitespace-nowrap transition-all duration-300 ease-in-out`}
      onClick={() => setActiveTab(tab as 'overview' | 'transactions')}
    >
      {tab.charAt(0).toUpperCase() + tab.slice(1)}
    </button>
  ))}
</nav>

    </header>
  );
};

export default Header;
