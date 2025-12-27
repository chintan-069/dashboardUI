import React, { useState, useEffect, useRef } from "react";

const TimeTracker = () => {
  // We'll track seconds elapsed
  const [seconds, setSeconds] = useState(5048); // 1:24:08 in seconds = 1*3600 + 24*60 + 8 = 5048

  // useRef for interval ID to clear later
  const intervalRef = useRef(null);

  // Format seconds into HH:MM:SS
  const formatTime = (secs) => {
    const hrs = Math.floor(secs / 3600)
      .toString()
      .padStart(2, "0");
    const mins = Math.floor((secs % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const secsLeft = (secs % 60).toString().padStart(2, "0");
    return `${hrs}:${mins}:${secsLeft}`;
  };

  // Start timer on mount
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup on unmount
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <>
      <div
        className="w-auto mt-3 h-[-webkit-fill-available] bg-gradient-to-tr from-[#0d361e] via-[#13482f] to-[#1f7f5c] rounded-xl p-6 shadow-lg w-56 flex flex-col items-center space-y-4 text-white transition-transform duration-100 
        transform  hover:scale-[1.02] hover:shadow-xl "
      >
        <div>
          <h2> Time Tracker</h2>
        </div>
        <div className="text-4xl font-mono font-bold tracking-widest select-none">
          {formatTime(seconds)}
        </div>
        {/* Controls */}
        <div className="flex space-x-6">
          {/* Pause Button */}
          <button
            aria-label="Pause Timer"
            className="w-12 h-12 rounded-full bg-[#1F7F5C] hover:bg-[#196948] flex items-center justify-center transition-colors"
            onClick={() => clearInterval(intervalRef.current)}
          >
            {/* Pause Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="white"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className="w-6 h-6"
            >
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          </button>

          {/* Stop Button */}
          <button
            aria-label="Stop Timer"
            className="w-12 h-12 rounded-full bg-[#D43D3D] hover:bg-[#a23030] flex items-center justify-center transition-colors"
            onClick={() => {
              clearInterval(intervalRef.current);
              setSeconds(0);
            }}
          >
            {/* Stop Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
              viewBox="0 0 24 24"
              className="w-6 h-6"
            >
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};

export default TimeTracker;
