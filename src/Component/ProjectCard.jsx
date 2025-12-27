// src/components/ProjectCard.js
import React from "react";
import { ArrowUpRight } from "lucide-react";

// const ProjectCard = ({ title, count, increase }) => {
//   return (
//     <div className="bg-white p-6 rounded-lg shadow-md">
//       <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
//       <p className="text-2xl font-bold text-gray-800 mt-2">{count}</p>
//       <p className="text-gray-500">{increase}</p>
//     </div>
//   );
// };

// export default ProjectCard;

const ProjectCard = ({ title, count, increase, highlighted }) => {
  return (
    <div
      className={`p-6 rounded-xl shadow-md transition-transform duration-100 
        transform  hover:scale-[1.02] hover:shadow-xl
        ${
          highlighted
            ? "bg-gradient-to-tr from-[#0d361e] via-[#13482f] to-[#1f7f5c] text-white"
            : "bg-white text-gray-900"
        }
      `}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium opacity-90 ">{title}</h3>

        {/* Top-right arrow button */}
        <div
          className=" shadow-s transition-transform duration-100 
        transform  hover:scale-[1.02] hover:shadow-xl"
        >
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md text-xl text-gray-800 
          hover:bg-gray-100 border border-green-600 "
          >
            🡥
          </button>
        </div>
      </div>

      <p className="text-4xl font-bold mt-2">{count}</p>
      <p className="text-xs mt-2 opacity-80">{increase}</p>
    </div>
  );
};

export default ProjectCard;
