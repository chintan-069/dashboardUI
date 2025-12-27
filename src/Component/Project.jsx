import React from "react";

const projects = [
  {
    name: "Develop API Endpoints",
    due: "Nov 26, 2024",
    icon: (
      <svg
        className="w-6 h-6 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20v-6M12 4v4m6 6v-4m-12 0v4m6 0h.01" />
      </svg>
    ),
  },
  {
    name: "Onboarding Flow",
    due: "Nov 21, 2024",
    icon: (
      <svg
        className="w-6 h-6 text-teal-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
  },
  {
    name: "Build Dashboard",
    due: "Nov 30, 2024",
    icon: (
      <svg
        className="w-6 h-6 text-yellow-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6h16M4 12h16M4 18h7" />
      </svg>
    ),
  },
  {
    name: "Optimize Page Load",
    due: "Dec 5, 2024",
    icon: (
      <svg
        className="w-6 h-6 text-orange-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3v18m9-9H3" />
      </svg>
    ),
  },
  {
    name: "Cross-Browser Testing",
    due: "Dec 6, 2024",
    icon: (
      <svg
        className="w-6 h-6 text-purple-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

const Project = () => {
  return (
    <div
      className="bg-white rounded-xl p-5 shadow-sm flex flex-col transition-transform duration-100 
        transform  hover:scale-[1.02] hover:shadow-xl "
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-800">Project</h3>
        <button className="border border-gray-300 px-3 py-1 rounded-md text-sm font-medium hover:bg-gray-100">
          + New
        </button>
      </div>

      <ul className="space-y-4 max-h-260px overflow-auto">
        {projects.map(({ name, due, icon }, i) => (
          <li key={i} className="flex items-center gap-3">
            <div>{icon}</div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">{name}</p>
              <p className="text-xs text-gray-500">Due date: {due}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Project;
