import React from 'react';

const Skeleton = () => {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 flex flex-col h-full animate-pulse">
      <div className="w-full aspect-square bg-gray-200 rounded-xl mb-4"></div>
      
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-16 h-4 bg-gray-200 rounded"></div>
          <div className="w-8 h-4 bg-gray-200 rounded"></div>
        </div>
        
        <div className="w-3/4 h-5 bg-gray-200 rounded mb-2"></div>
        <div className="w-1/2 h-4 bg-gray-200 rounded mb-4"></div>
        
        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="w-16 h-6 bg-gray-200 rounded"></div>
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
