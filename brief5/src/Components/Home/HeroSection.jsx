import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const HeroSection = () => {
  const { user } = useSelector((state) => state.auth);

  const handleExplore = () => {
    // Scroll to startups section
    const startupsSection = document.querySelector('#startups-section');
    if (startupsSection) {
      startupsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Content */}
        <div className="flex-1 max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Construisons l'écosystème digital du Maroc
          </h1>
          <p className="text-lg text-purple-100 mb-8 leading-relaxed">
            Connectez-vous avec des startups les plus innovantes, 
            trouvez des investisseurs et développez vos compétences qui 
            façonnent l'avenir digital du Maroc.
          </p>
          <div className="flex space-x-4">
            {user && (user.role === 'startup' || user.role === 'admin') ? (
              <Link 
                to="/publish-startup"
                className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Créer ma startup
              </Link>
            ) : (
              <Link 
                to={user ? "/events" : "/register"}
                className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                {user ? "Voir les événements" : "Rejoindre la communauté"}
              </Link>
            )}
            <button 
              onClick={handleExplore}
              className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-colors"
            >
              Explorer
            </button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="flex-1 flex justify-end">
          <div className="relative w-96 h-64">
            {/* Orange background circle */}
            <div className="absolute top-0 right-0 w-80 h-48 bg-orange-400 rounded-2xl"></div>
            
            {/* Teal circle with city illustration */}
            <div className="absolute top-8 left-8 w-64 h-64 bg-teal-500 rounded-full flex items-center justify-center">
              {/* City skyline illustration */}
              <div className="text-white">
                <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
                  {/* Buildings */}
                  <rect x="10" y="40" width="15" height="30" fill="white" opacity="0.9"/>
                  <rect x="30" y="30" width="20" height="40" fill="white" opacity="0.9"/>
                  <rect x="55" y="35" width="18" height="35" fill="white" opacity="0.9"/>
                  <rect x="78" y="25" width="22" height="45" fill="white" opacity="0.9"/>
                  
                  {/* Rocket */}
                  <path d="M85 15 L90 5 L95 15 L90 20 Z" fill="white"/>
                  
                  {/* Stars/dots */}
                  <circle cx="20" cy="20" r="2" fill="white" opacity="0.7"/>
                  <circle cx="40" cy="15" r="1.5" fill="white" opacity="0.7"/>
                  <circle cx="70" cy="18" r="2" fill="white" opacity="0.7"/>
                </svg>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-4 left-4 w-3 h-3 bg-yellow-300 rounded-full"></div>
            <div className="absolute bottom-8 right-12 w-4 h-4 bg-pink-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;