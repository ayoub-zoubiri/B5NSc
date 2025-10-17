// Dashboard page components
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getStartups } from '../redux/slices/startupsSlice';
import { getEvents } from '../redux/slices/eventsSlice';
import { getPosts } from '../redux/slices/discussionsSlice';
import DashboardSidebar from '../Components/Dashboard/DashboardSidebar';
import DashboardHeader from '../Components/Dashboard/DashboardHeader';
import StatsCards from '../Components/Dashboard/StatsCards';
import DashboardContent from '../Components/Dashboard/DashboardContent';

const Dashboard = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Load all data when dashboard mounts
    dispatch(getStartups());
    dispatch(getEvents());
    dispatch(getPosts());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Header with search and notifications */}
        <DashboardHeader />

        {/* Dashboard main content */}
        <main className="flex-1 p-6 bg-gray-50">
          {/* Statistics cards */}
          <StatsCards />
          
          {/* Charts and activities */}
          <DashboardContent />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;