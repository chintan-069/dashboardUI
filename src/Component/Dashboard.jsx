// src/components/Dashboard.js
import React from "react";
import ProjectCard from "./ProjectCard";
import TimeTracker from "./TimeTracker";
import ProjectProgressRing from "./ProgressRing";
import ProjectAnalytics from "./ProjectAnalytics";
import Project from "./Project";
import TeamCollaboration from "./TeamCollabration";

const Dashboard = () => {
  return (
    <div className="bg-gray-200 shadow-sm p-6 space-y-4  rounded-xl">
      {/* TOP STATS */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3">
        {/* Left: Dashboard title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        {/* Right: Two buttons */}
        <div className="flex gap-3 mt-4 sm:mt-0">
          {/* Button 1 */}
          <button className=" flex items-center gap-2 px-4 py-2 rounded-full bg-green-700 text-white font-medium hover:bg-green-800 transition">
            + New Project
          </button>

          {/* Button 2 */}
          <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-green-700 text-green-700 font-medium hover:bg-green-100 transition">
            Import Data
          </button>
        </div>
      </div>
      <h6 className="text-gray-400">
        Plane, Prioritize and accomplish your task with ease
      </h6>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-2xl">
        <ProjectCard
          title="Total Projects"
          count="24"
          increase="Increased from last month"
          highlighted
        />
        <ProjectCard
          title="Ended Projects"
          count="10"
          increase="Increased from last month"
        />
        <ProjectCard
          title="Running Projects"
          count="12"
          increase="Increased from last month"
        />
        <ProjectCard title="Pending Project" count="2" increase="On Discuss" />
      </div>

      {/* MAIN GRID (EXACT IMAGE LAYOUT) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 items-start">
        {/* Project Analytics */}
        <div className="lg:col-span-2">
          <ProjectAnalytics />
          {/* <br></br> */}
          <div className="mb-3"></div>
          <TeamCollaboration />
        </div>

        {/* Reminders */}
        <div>
          <div
            className="bg-white p-6 rounded-xl shadow-md min-h-[230px] transition-transform duration-100 
        transform  hover:scale-[1.02] hover:shadow-xl"
          >
            <h3 className="font-semibold text-lg mb-4">Reminders</h3>
            <p className="text-gray-700">Meeting with Arc Company</p>
            <p className="text-gray-500 text-sm">02:00 pm – 04:00 pm</p>
            <button className="flex justify-center mt-4 bg-gradient-to-tr from-[#0d361e] via-[#13482f] to-[#1f7f5c] text-white px-6 py-2 rounded-xl">
              Start Meeting
            </button>
          </div>
          <div className="mb-4"></div>
          {/* <br></br> */}
          <ProjectProgressRing />
        </div>

        {/* Project */}
        <div>
          <Project />
          {/* <br></br> */}
          <TimeTracker />
        </div>

        {/* Team Collaboration
        <div className=""></div>

        {/* Project Progress */}

        {/* Time Tracker */}
        {/* <TimeTracker /> */}
      </div>
    </div>
  );
};

export default Dashboard;

// const Dashboard = () => {
//   return (
//     <div className="p-6 space-y-8">
//       {/* Stats cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <ProjectCard
//           title="Total Projects"
//           count="24"
//           increase="Increased from last month"
//           highlighted
//         />
//         <ProjectCard
//           title="Ended Projects"
//           count="10"
//           increase="Increased from last month"
//         />
//         <ProjectCard
//           title="Running Projects"
//           count="12"
//           increase="Increased from last month"
//         />
//         <ProjectCard title="Pending Project" count="2" increase="On Discuss" />
//       </div>

//       {/* Main dashboard grid */}
//       {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"> */}
//       <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr_1fr] gap-6">
//         {/* Left column: Project Analytics + Team Collaboration */}
//         <div className="flex flex-col gap-6">
//           <ProjectAnalytics />
//           <TeamCollaboration />
//         </div>

//         {/* Middle column: Project Progress + Reminders */}
//         <div className="flex flex-col gap-6">
//           <div className="bg-white p-6 rounded-lg shadow-md">
//             <h2 className="text-2xl font-semibold text-gray-900">Reminders</h2>
//             <div className="mt-4">
//               <p className="text-gray-600">Meeting with Arc Company</p>
//               <p className="text-gray-500">Time: 02:00 pm - 04:00 pm</p>
//               <button className="mt-4 bg-gradient-to-tr from-[#0d361e] via-[#13482f] to-[#1f7f5c] rounded-xl px-6 py-2 text-white shadow-lg">
//                 Start Meeting
//               </button>
//             </div>
//           </div>
//           <ProjectProgressRing />
//         </div>

//         {/* Right column: Project + Time Tracker */}
//         <div className="flex flex-col gap-6">
//           <Project />
//           <TimeTracker />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
