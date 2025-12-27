import React, { useState } from "react";
import { Bell, Mail, Search } from "lucide-react";

const Navbar = ({ openSidebar }) => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="bg-gray-200 shadow-sm rounded-xl relative">
      <div className="px-3 py-2 flex items-center justify-between gap-2">
        {/* LEFT */}
        <div className="flex items-center gap-2">
          <button
            onClick={openSidebar}
            className="lg:hidden text-2xl font-bold"
          >
            ☰
          </button>

          {/* SEARCH — ALWAYS VISIBLE */}
          <div className="flex items-center bg-white rounded-lg px-3 py-2 w-[180px] sm:w-[240px] md:w-[300px]">
            <Search size={16} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search task"
              className="ml-2 outline-none w-full text-sm"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3 relative">
          {/* Desktop Icons */}
          <button className="hidden sm:flex p-2 rounded-lg hover:bg-gray-100">
            <Mail size={18} />
          </button>
          <button className="hidden sm:flex p-2 rounded-lg hover:bg-gray-100">
            <Bell size={18} />
          </button>

          {/* Profile */}
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="flex items-center gap-2"
          >
            <div className="h-8 w-8 rounded-full bg-gray-300" />
            <div className="hidden md:flex flex-col text-sm text-left">
              <span className="font-medium text-gray-800">Totok Michael</span>
              <span className="text-gray-500 text-xs">
                ttmichael20@gmail.com
              </span>
            </div>
          </button>

          {/* MOBILE DROPDOWN */}
          {openMenu && (
            <div className="absolute right-0 top-12 bg-white rounded-lg shadow-lg p-2 w-40 sm:hidden">
              <button className="flex items-center gap-2 p-2 hover:bg-gray-100 w-full rounded">
                <Mail size={16} /> Mail
              </button>
              <button className="flex items-center gap-2 p-2 hover:bg-gray-100 w-full rounded">
                <Bell size={16} /> Notifications
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
