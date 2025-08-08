"use client";

import React, { useState } from "react";
import { FiMenu } from "react-icons/fi";
import Image from "next/image";
import logo from "../assets/logo.png"; 

type LayoutProps = {
  children: React.ReactNode;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = ["Dashboard", "Transactions", "Reports", "Settings"];
  const activeItem = "Dashboard";

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <div
        className={`fixed top-0 left-0 z-40 h-full w-64 bg-white transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static md:block`}
      >
        <div className="flex items-center gap-2 px-6 py-5  mt-6">
          <Image src={logo} alt="Logo" width={28} height={28} />
          <span className="text-lg font-semibold text-teal-700 italic">FinTrack</span>
        </div>
        <nav className="mt-2 space-y-1 px-4">
          {menuItems.map((item) => (
            <a
              key={item}
              href="#"
              className={`block px-4 py-2 rounded-full text-sm transition-colors ${
                item === activeItem
                  ? "bg-gray-200 text-gray-800"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="flex flex-col flex-1 overflow-auto">
        <header className="flex items-center gap-2 px-4 py-3 bg-white border-b md:hidden">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <FiMenu className="text-2xl text-gray-700" />
          </button>
          <Image src={logo} alt="Logo" width={24} height={24} />
          <span className="text-base font-semibold text-teal-700 italic">
            FinTrack
          </span>
        </header>
        <main className="flex-1 overflow-y-auto p-4">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
