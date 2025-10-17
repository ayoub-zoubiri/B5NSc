import { useSelector } from 'react-redux';

const DashboardContent = () => {
  const { startups } = useSelector((state) => state.startups);
  const { events } = useSelector((state) => state.events);

  // Calculate sector distribution from startups
  const getSectorStats = () => {
    const sectorCounts = {};
    startups.forEach(startup => {
      sectorCounts[startup.sector] = (sectorCounts[startup.sector] || 0) + 1;
    });
    
    const total = startups.length || 1;
    const sectorArray = Object.entries(sectorCounts).map(([sector, count]) => ({
      sector,
      count,
      percentage: ((count / total) * 100).toFixed(1)
    }));
    
    return [...sectorArray].sort((a, b) => b.count - a.count);
  };

  const sectorStats = getSectorStats();

  // Generate recent activities based on actual data
  const getRecentActivities = () => {
    const activities = [];
    
    // Add recent startups - create a copy of the array before sorting
    const recentStartups = [...startups]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 2);
    
    recentStartups.forEach((startup, index) => {
      activities.push({
        id: `startup-${startup.id}`,
        icon: '🏢',
        title: 'Nouvelle startup ajoutée',
        description: `${startup.name} - ${startup.sector}`,
        time: `Il y a ${index + 1} jour${index > 0 ? 's' : ''}`
      });
    });

    // Add a generic event activity
    activities.push({
      id: 'event-generic',
      icon: '📅',
      title: 'Événements disponibles',
      description: 'Consultez les prochains événements',
      time: 'Maintenant'
    });

    return activities.slice(0, 3);
  };

  const recentActivities = getRecentActivities();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Chart Section */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">Startups par secteur</h3>
          </div>

          {/* Sector Statistics */}
          {startups.length > 0 ? (
            <div className="space-y-4">
              {sectorStats.slice(0, 6).map((stat, index) => {
                const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-gray-500'];
                return (
                  <div key={stat.sector} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${colors[index]}`}></div>
                      <span className="text-sm text-gray-700">{stat.sector}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-800">{stat.count}</span>
                      <span className="text-xs text-gray-500">({stat.percentage}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">Aucune donnée disponible</p>
            </div>
          )}
        </div>
      </div>

      {/* Actions & Activities */}
      <div className="space-y-4">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="text-base font-semibold text-gray-800 mb-3">Actions rapides</h3>
          <div className="space-y-2">
            <button 
              onClick={() => window.location.href = '/publish-startup'}
              className="w-full bg-blue-600 text-white py-2 px-3 rounded text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <span>➕</span>
              <span>Ajouter Startup</span>
            </button>
            <button 
              onClick={() => window.location.href = '/add-event'}
              className="w-full bg-purple-600 text-white py-2 px-3 rounded text-sm font-medium hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2"
            >
              <span>📅</span>
              <span>Ajouter Événement</span>
            </button>
            <button 
              onClick={() => window.location.href = '/manage-startups'}
              className="w-full bg-green-600 text-white py-2 px-3 rounded text-sm font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
            >
              <span>🏢</span>
              <span>Gérer Startups</span>
            </button>
            <button 
              onClick={() => window.location.href = '/manage-events'}
              className="w-full bg-orange-600 text-white py-2 px-3 rounded text-sm font-medium hover:bg-orange-700 transition-colors flex items-center justify-center space-x-2"
            >
              <span>📅</span>
              <span>Gérer Événements</span>
            </button>
            <button 
              onClick={() => {
                const data = JSON.stringify({ startups, events }, null, 2);
                const blob = new Blob([data], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'maroc-digital-hub-data.json';
                a.click();
              }}
              className="w-full border border-gray-300 text-gray-700 py-2 px-3 rounded text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
            >
              <span>📥</span>
              <span>Exporter Données</span>
            </button>
            <div className="text-xs text-gray-500 text-center mt-2">
              💡 Utilisez "Gérer" pour modifier/supprimer
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-semibold text-gray-800">Activités récentes</h3>
            <button 
              onClick={() => window.location.href = '/discussions'}
              className="text-blue-600 hover:text-blue-700 text-xs font-medium"
            >
              Voir tout
            </button>
          </div>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">{activity.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800">{activity.title}</p>
                  <p className="text-xs text-gray-600">{activity.description}</p>
                </div>
                <span className="text-xs text-gray-500 flex-shrink-0">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;