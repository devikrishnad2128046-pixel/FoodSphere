import React from "react";

function ImpactCard({ title, value, description }) {
  return (
    <div className="h-full bg-[#191519] border border-[#594044] rounded-xl p-5 text-white">

      <div className="flex justify-between items-center">

        <p className="text-xs text-gray-400">
          {title}
        </p>

        <span className="bg-red-700 px-2 py-1 rounded text-xs">
          ✦
        </span>

      </div>

      <h2 className="text-3xl font-bold mt-7">
        {value}
      </h2>

      {description && (
        <p className="text-xs text-gray-400 mt-2 leading-5">
          {description}
        </p>
      )}

    </div>
  );
}

export default ImpactCard;