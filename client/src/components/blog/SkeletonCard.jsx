import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 flex flex-col gap-5 h-[340px] animate-pulse">
      <div className="flex gap-2">
        <div className="w-16 h-6 bg-gray-100 rounded-full" />
        <div className="w-16 h-6 bg-gray-100 rounded-full" />
      </div>
      
      <div className="flex flex-col gap-3">
        <div className="w-full h-8 bg-gray-100 rounded-xl" />
        <div className="w-3/4 h-8 bg-gray-100 rounded-xl" />
      </div>

      <div className="flex flex-col gap-2 mt-2">
        <div className="w-full h-4 bg-gray-50 rounded-lg" />
        <div className="w-full h-4 bg-gray-50 rounded-lg" />
        <div className="w-1/2 h-4 bg-gray-50 rounded-lg" />
      </div>

      <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gray-100" />
          <div className="flex flex-col gap-1">
            <div className="w-20 h-3 bg-gray-100 rounded-lg" />
            <div className="w-16 h-2 bg-gray-50 rounded-lg" />
          </div>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-gray-100" />
      </div>
    </div>
  );
};

export default SkeletonCard;
