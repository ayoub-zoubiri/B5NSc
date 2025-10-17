import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const StatsCards = () => {
  const { startups } = useSelector((state) => state.startups);
  const { events } = useSelector((state) => state.events);
  const [totalUsers, setTotalUsers] = useState(0);

  useEffect(() => {
    // Fetch total users count
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:3001/users');
        if (response.ok) {
          const data = await response.json();
          setTotalUsers(data.length);
        }
      } catch (error) {
        console.error('Error fetching users:', error);
        setTotalUsers(0);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Startups Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Nb. de startups</p>
            <p className="text-2xl font-bold text-gray-800">{startups.length}</p>
          </div>
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg">🏢</span>
          </div>
        </div>
      </div>

      {/* Events Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Nb. d'événements</p>
            <p className="text-2xl font-bold text-gray-800">{events.length}</p>
          </div>
          <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg">📅</span>
          </div>
        </div>
      </div>

      {/* Users Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Nb. d'utilisateurs</p>
            <p className="text-2xl font-bold text-gray-800">{totalUsers}</p>
          </div>
          <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg">👥</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;