import React from "react";

const ProjectProgressRing = () => {
  const total = 100;

  // 🔹 STATIC for now (dynamic later)
  const completed = 41;
  const inProgress = 32;

  // 🔹 DYNAMIC COLORS (NOT hard-coded in JSX)
  const COLORS = {
    completed: "#1F7F5C",
    inProgress: "#7BC6A4",
    pending: "#D1D5DB",
  };

  const radius = 84;
  const strokeWidth = 24;
  const semiCircumference = Math.PI * radius;

  // 🔹 Dynamic arc lengths
  const completedLength = (completed / total) * semiCircumference;
  const inProgressLength = (inProgress / total) * semiCircumference;

  return (
    <div
      className="bg-white rounded-xl p-6 pb-[20%] shadow-sm transition-transform duration-100 
        transform  hover:scale-[1.02] hover:shadow-xl"
    >
      <h3 className="font-semibold text-gray-800 mb-4">Project Progress</h3>

      <div className="relative flex justify-center">
        <svg width="220" height="140" viewBox="0 0 220 120">
          {/* Pending (dashed remainder) */}
          <path
            d="M20 110 A90 90 0 0 1 200 110"
            fill="none"
            stroke={`${COLORS.pending}`}
            strokeWidth={strokeWidth}
            strokeDasharray="6 8"
            strokeLinecap="round"
          />

          {/* In Progress */}
          <path
            d="M20 110 A90 90 0 0 1 200 110"
            fill="none"
            stroke={`${COLORS.inProgress}`}
            strokeWidth={strokeWidth}
            strokeDasharray={`${inProgressLength} ${semiCircumference}`}
            strokeDashoffset={-completedLength}
            strokeLinecap="round"
          />

          {/* Completed */}
          <path
            d="M20 110 A90 90 0 0 1 200 110"
            fill="none"
            stroke={`${COLORS.completed}`}
            strokeWidth={strokeWidth}
            strokeDasharray={`${completedLength} ${semiCircumference}`}
            strokeDashoffset="0"
            strokeLinecap="round"
          />
        </svg>

        {/* Center Text */}
        <div className="absolute bottom-2 flex flex-col items-center">
          <span className="text-3xl font-bold text-gray-800">{completed}%</span>
          <span className="text-sm text-gray-500">Project Ended</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 text-sm text-gray-600">
        <Legend color={COLORS.completed} label="Completed" />
        <Legend color={COLORS.inProgress} label="In Progress" />
        <Legend color={COLORS.pending} label="Pending" dashed />
      </div>
    </div>
  );
};

const Legend = ({ color, label, dashed }) => (
  <div className="flex items-center gap-2">
    <span
      className={`w-3 h-3 rounded-full ${dashed ? "border" : ""}`}
      style={{
        backgroundColor: dashed ? "transparent" : `${color}`,
        borderColor: dashed ? `${color}` : "transparent",
      }}
    />
    {label}
  </div>
);

export default ProjectProgressRing;
