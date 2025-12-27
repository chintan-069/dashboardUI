import React, { useEffect, useState } from "react";

// API-like data
const fetchAnalytics = () =>
  Promise.resolve([
    { day: "S", value: 4 },
    { day: "M", value: 15 },
    { day: "T", value: 30 },
    { day: "W", value: 50 },
    { day: "T", value: 65 },
    { day: "F", value: 85 },
    { day: "S", value: 100 },
  ]);

const getBarStyle = (value) => {
  if (value === 0) {
    return {
      background:
        "repeating-linear-gradient(45deg, rgba(31,122,77,0.5), rgba(31,122,77,0.5) 6px, transparent 6px, transparent 12px)",
    };
  }

  if (value > 80) return { background: "#1F7A4D" };
  if (value > 50) return { background: "#2F8F5F" };
  if (value > 20) return { background: "#6FBF9A" };

  return { background: "#BFE5D3" };
};

const ProjectAnalytics = () => {
  const [data, setData] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetchAnalytics().then((res) => {
      setData(res);
      requestAnimationFrame(() => setLoaded(true));
    });
  }, []);

  return (
    // <div className="bg-white rounded-xl p-5 shadow-sm w-full">
    <div
      className="bg-white rounded-xl p-6 shadow-sm w-full min-h-[220px] transition-transform duration-100 
        transform  hover:scale-[1.02] hover:shadow-xl"
    >
      <h3 className="font-semibold text-gray-800 mb-4">Project Analytics</h3>

      <div className="grid grid-cols-7 gap-4 items-end h-36">
        {data.map(({ day, value }, i) => (
          <div key={i} className="flex flex-col items-center group h-full">
            <div className="h-full flex items-end">
              <div
                className="relative w-[38px] rounded-full origin-bottom transition-transform duration-700"
                style={{
                  height: `${value}%`,
                  transform: loaded ? "scaleY(1)" : "scaleY(0)",
                  ...getBarStyle(value),
                }}
              >
                {/* Tooltip */}
                {value > 0 && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform text-xs bg-gray-800 text-white px-2 py-1 rounded">
                    {value}%
                  </div>
                )}
              </div>
            </div>

            <span className="mt-2 text-xs font-medium text-gray-600">
              {day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectAnalytics;
