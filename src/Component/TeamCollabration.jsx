import React from "react";

const members = [
  {
    name: "Alexandra Deff",
    role: "Working on Github Project Repository",
    status: "Completed",
    statusColor: "bg-green-100 text-green-700",
    avatar: "https://i.pravatar.cc/40?img=1",
  },
  {
    name: "Edwin Adenike",
    role: "Working on Integrate User Authentication System",
    status: "In Progress",
    statusColor: "bg-yellow-100 text-yellow-700",
    avatar: "https://i.pravatar.cc/40?img=2",
  },
  {
    name: "Isaac Oluwatemilorun",
    role: "Working on Develop Search and Filter Functionality",
    status: "Pending",
    statusColor: "bg-red-100 text-red-700",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
  {
    name: "David Oshodi",
    role: "Working on Responsive Layout for Homepage",
    status: "In Progress",
    statusColor: "bg-yellow-100 text-yellow-700",
    avatar: "https://i.pravatar.cc/40?img=4",
  },
];

const TeamCollaboration = () => {
  return (
    <div
      className="bg-white rounded-xl p-5 pb-[4%]  shadow-sm flex flex-col transition-transform duration-100 
        transform  hover:scale-[1.02] hover:shadow-xl"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-800">Team Collaboration</h3>
        <button className="border border-gray-300 px-3 py-1 rounded-md text-sm font-medium hover:bg-gray-100">
          + Add Member
        </button>
      </div>

      <ul className="space-y-4 overflow-auto max-h-260px">
        {members.map(({ name, role, status, statusColor, avatar }, i) => (
          <li key={i} className="flex items-center gap-4">
            <img
              src={avatar}
              alt={name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <p className="font-semibold text-gray-800">{name}</p>
              <p className="text-sm text-gray-500">{role}</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}
            >
              {status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TeamCollaboration;
