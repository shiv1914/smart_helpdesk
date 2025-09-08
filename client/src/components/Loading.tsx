import React from "react";

export default function Loading() {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="animate-spin h-8 w-8 rounded-full border-4 border-gray-300 border-t-transparent" />
    </div>
  );
}
