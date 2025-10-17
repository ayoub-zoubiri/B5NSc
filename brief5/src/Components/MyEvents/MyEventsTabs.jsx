import { useState } from 'react';

const MyEventsTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex space-x-8 mb-8 border-b border-gray-200">
      <button
        onClick={() => setActiveTab('upcoming')}
        className={`pb-4 px-1 border-b-2 font-medium text-sm ${
          activeTab === 'upcoming'
            ? 'border-blue-500 text-blue-600'
            : 'border-transparent text-gray-500 hover:text-gray-700'
        }`}
      >
        Événements à venir (4)
      </button>
      <button
        onClick={() => setActiveTab('past')}
        className={`pb-4 px-1 border-b-2 font-medium text-sm ${
          activeTab === 'past'
            ? 'border-blue-500 text-blue-600'
            : 'border-transparent text-gray-500 hover:text-gray-700'
        }`}
      >
        Événements passés (3)
      </button>
    </div>
  );
};

export default MyEventsTabs;