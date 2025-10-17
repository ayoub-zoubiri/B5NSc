// MyEvents page components
import { useState } from 'react';
import MyEventsHeader from '../Components/MyEvents/MyEventsHeader';
import MyEventsTabs from '../Components/MyEvents/MyEventsTabs';
import MyEventsList from '../Components/MyEvents/MyEventsList';

const MyEvents = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header with title and event count */}
      <MyEventsHeader />

      {/* Main content area */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tab navigation for upcoming/past events */}
        <MyEventsTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* List of events based on active tab */}
        <MyEventsList activeTab={activeTab} />
      </div>
    </div>
  );
};

export default MyEvents;