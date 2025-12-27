// src/App.js
import React, { useState } from "react";
import Sidebar from "./Component/Sidebar";
import Navbar from "./Component/Navbar";
import Dashboard from "./Component/Dashboard";

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className=" bg-white p-2 text-xl">
        <Sidebar isOpen={isSidebarOpen} closeSidebar={closeSidebar} />
      </div>

      {/* Main content */}
      <div className=" bg-white p-2 w-full lg:w-full sm:w-full text-lg">
        <div>
          <Navbar openSidebar={openSidebar} />
        </div>

        <div className="pt-3">
          <Dashboard />
        </div>
      </div>
    </div>
  );
};

export default App;
