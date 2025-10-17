import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const CTASection = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Rejoignez l'écosystème digital du Maroc
        </h2>
        <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
          Que vous soyez entrepreneur, investisseur ou passionné de tech, trouvez votre place 
          dans notre communauté.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {user ? (
            <>
              {(user.role === 'startup' || user.role === 'admin') ? (
                <Link 
                  to="/publish-startup"
                  className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  Créer ma startup
                </Link>
              ) : (
                <Link 
                  to="/events"
                  className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  Découvrir les événements
                </Link>
              )}
              <Link 
                to="/discussions"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Rejoindre les discussions
              </Link>
            </>
          ) : (
            <>
              <Link 
                to="/register"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Créer un compte
              </Link>
              <Link 
                to="/login"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Se connecter
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTASection;