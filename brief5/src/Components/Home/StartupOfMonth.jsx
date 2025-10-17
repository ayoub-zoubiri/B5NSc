import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getStartups } from '../../redux/slices/startupsSlice';

const StartupOfMonth = () => {
  const dispatch = useDispatch();
  const { startups, isLoading } = useSelector((state) => state.startups);

  useEffect(() => {
    dispatch(getStartups());
  }, [dispatch]);

  // Get the most recent startup as "Startup of the Month"
  const featuredStartup = startups.length > 0 ? startups[0] : null;

  if (isLoading) {
    return (
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Startup du Mois
          </h2>
          <div className="bg-gradient-to-r from-teal-100 to-teal-200 rounded-2xl p-8 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!featuredStartup) {
    return (
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Startup du Mois
          </h2>
          <div className="bg-gradient-to-r from-teal-100 to-teal-200 rounded-2xl p-8 flex items-center justify-center">
            <p className="text-gray-600">Aucune startup disponible pour le moment</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Startup du Mois
        </h2>

        <div className="bg-gradient-to-r from-teal-100 to-teal-200 rounded-2xl p-8 flex items-center justify-between">
          {/* Left Content */}
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {featuredStartup.name.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{featuredStartup.name}</h3>
                <p className="text-gray-600">{featuredStartup.sector}</p>
              </div>
            </div>

            <p className="text-gray-700 mb-6 max-w-md">
              {featuredStartup.description}
            </p>

            <div className="flex space-x-4">
              <button 
                onClick={() => alert(`Plus d'informations sur ${featuredStartup.name} : ${featuredStartup.description}`)}
                className="bg-purple-600 text-white px-6 py-2 rounded-full font-medium hover:bg-purple-700 transition-colors"
              >
                En savoir plus
              </button>
              <button 
                onClick={() => alert(`Contacter ${featuredStartup.name} - Fonctionnalité à venir`)}
                className="border-2 border-teal-600 text-teal-600 px-6 py-2 rounded-full font-medium hover:bg-teal-600 hover:text-white transition-colors"
              >
                Contacter
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-end">
            <div className="w-80 h-48 bg-gradient-to-br from-green-400 to-yellow-400 rounded-xl relative overflow-hidden">
              {/* Simple field illustration */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-green-500 rounded-b-xl"></div>
              <div className="absolute bottom-16 left-8 w-4 h-8 bg-yellow-600 rounded-t-full"></div>
              <div className="absolute bottom-16 left-16 w-4 h-6 bg-yellow-600 rounded-t-full"></div>
              <div className="absolute bottom-16 left-24 w-4 h-10 bg-yellow-600 rounded-t-full"></div>
              
              {/* Phone mockup */}
              <div className="absolute top-8 right-8 w-16 h-28 bg-gray-800 rounded-lg flex items-center justify-center">
                <div className="w-12 h-20 bg-blue-400 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartupOfMonth;