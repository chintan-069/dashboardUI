// src/components/Sidebar.js
import React, { useState } from "react";
import {
  Home,
  CheckSquare,
  Calendar,
  BarChart2,
  Users,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react"; // install: npm i lucide-react

const Sidebar = ({ isOpen, closeSidebar }) => {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const mainMenu = [
    { name: "Dashboard", icon: Home },
    { name: "Tasks", icon: CheckSquare },
    { name: "Calendar", icon: Calendar },
    { name: "Analytics", icon: BarChart2 },
    { name: "Team", icon: Users },
  ];

  const generalMenu = [
    { name: "Settings", icon: Settings },
    { name: "Help", icon: HelpCircle },
    { name: "Logout", icon: LogOut },
  ];

  return (
    <>
      {/* Overlay (mobile only) */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`flex flex-col rounded-xl fixed top-0 left-0 z-50 h-[-webkit-fill-available] lg:h-full w-60 bg-gray-200 shadow-lg
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static lg:shadow-none`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-white font-bold">
              D
            </div>
            <span className="font-semibold text-gray-800">Donezo</span>
          </div>
          {/* Close button mobile */}
          <button
            onClick={closeSidebar}
            className="lg:hidden text-xl font-bold"
          >
            ╳
          </button>
        </div>

        {/* Main Menu */}
        <nav className="px-4 mt-4 space-y-2">
          {mainMenu.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex items-center w-full gap-3 p-3 rounded-lg text-gray-600 
                  ${
                    isActive
                      ? "bg-green-100 text-green-700 font-semibold"
                      : "hover:bg-gray-100"
                  }
                  transition`}
              >
                <Icon size={20} />
                <span className="text-sm">{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* General */}
        <div className="px-4 pt-10 text-green-600 font-medium">General</div>
        <nav className="px-4 pt-3 space-y-2">
          {generalMenu.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className="flex items-center w-full gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition"
              >
                <Icon size={20} />
                <span className="text-sm">{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
