import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getStartups } from '../../redux/slices/startupsSlice';

const StartupsGrid = () => {
  const dispatch = useDispatch();
  const { startups, isLoading } = useSelector((state) => state.startups);

  useEffect(() => {
    dispatch(getStartups());
  }, [dispatch]);

  // Helper function to get color based on sector
  const getSectorColor = (sector) => {
    const colors = {
      'PropTech': 'bg-purple-600',
      'AgTech': 'bg-green-600',
      'EdTech': 'bg-blue-600',
      'HealthTech': 'bg-red-600',
      'FinTech': 'bg-yellow-600',
      'CleanTech': 'bg-teal-600',
      'LogTech': 'bg-indigo-600',
      'TravelTech': 'bg-orange-600'
    };
    return colors[sector] || 'bg-gray-600';
  };

  // Helper function to calculate time since creation
  const getTimeSince = (createdAt) => {
    const now = new Date();
    const created = new Date(createdAt);
    const diffTime = Math.abs(now - created);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Il y a 1 jour';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    if (diffDays < 14) return 'Il y a 1 semaine';
    if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaines`;
    return `Il y a ${Math.floor(diffDays / 30)} mois`;
  };

  return (
    <section className="py-16 px-6 bg-gray-50" id="startups-section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Découvrez nos Startups
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explorez l'innovation marocaine à travers nos startups révolutionnaires qui façonnent l'avenir dans leurs 
            domaines respectifs.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {startups.slice(0, 6).map((startup) => (
              <div key={startup.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 ${getSectorColor(startup.sector)} rounded-lg flex items-center justify-center`}>
                    <span className="text-white font-bold text-lg">
                      {startup.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{startup.name}</h3>
                    <p className="text-sm text-gray-500">{startup.sector}</p>
                  </div>
                </div>

                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                  {startup.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{getTimeSince(startup.createdAt)}</span>
                  <button 
                    onClick={() => alert(`${startup.name}\nSecteur: ${startup.sector}\n\n${startup.description}`)}
                    className="text-blue-600 text-sm font-medium hover:text-blue-700"
                  >
                    Voir plus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && startups.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucune startup disponible pour le moment</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default StartupsGrid;