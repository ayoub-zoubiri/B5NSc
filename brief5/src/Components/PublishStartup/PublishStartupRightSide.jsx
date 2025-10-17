import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createStartup, reset } from '../../redux/slices/startupsSlice';

const PublishStartupRightSide = () => {
  const [formData, setFormData] = useState({
    name: '',
    sector: '',
    description: '',
    website: '',
    fundingStage: '',
    teamSize: ''
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isError, isSuccess, message } = useSelector((state) => state.startups);

  useEffect(() => {
    if (isError) {
      console.error(message);
    }

    if (isSuccess) {
      navigate('/');
    }

    dispatch(reset());
  }, [isError, isSuccess, message, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.sector || !formData.description) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    // Prepare startup data
    const startupData = {
      name: formData.name,
      sector: formData.sector,
      description: formData.description,
      website: formData.website || '',
      fundingStage: formData.fundingStage || '',
      teamSize: formData.teamSize ? parseInt(formData.teamSize) : null
    };

    dispatch(createStartup(startupData));
  };

  return (
    <div className="flex-1 bg-gray-50 flex items-center justify-center p-12">
      <div className="w-full max-w-md">
        {/* Logo and title */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl">🚀</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Nouvelle Startup
          </h2>
        </div>
        
        {/* Error message */}
        {isError && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {message}
          </div>
        )}
        
        {/* Publish startup form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nom de la startup *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🏢
              </span>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nom de votre startup"
                required
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="sector" className="block text-sm font-medium text-gray-700 mb-2">
              Secteur *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                📂
              </span>
              <select
                id="sector"
                name="sector"
                value={formData.sector}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                required
              >
                <option value="">Sélectionner un secteur</option>
                <option value="FinTech">FinTech</option>
                <option value="EdTech">EdTech</option>
                <option value="HealthTech">HealthTech</option>
                <option value="PropTech">PropTech</option>
                <option value="AgTech">AgTech</option>
                <option value="CleanTech">CleanTech</option>
                <option value="LogTech">LogTech</option>
                <option value="TravelTech">TravelTech</option>
              </select>
            </div>
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Décrivez votre startup, votre mission et votre vision..."
              required
            ></textarea>
          </div>
          
          <div>
            <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
              Site web
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🌐
              </span>
              <input
                type="url"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://votre-startup.com"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="fundingStage" className="block text-sm font-medium text-gray-700 mb-2">
              Stade de financement
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                💰
              </span>
              <select
                id="fundingStage"
                name="fundingStage"
                value={formData.fundingStage}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
              >
                <option value="">Sélectionner le stade</option>
                <option value="idea">Idée</option>
                <option value="prototype">Prototype</option>
                <option value="mvp">MVP</option>
                <option value="seed">Seed</option>
                <option value="series-a">Série A</option>
                <option value="series-b">Série B</option>
                <option value="growth">Croissance</option>
              </select>
            </div>
          </div>
          
          <div>
            <label htmlFor="teamSize" className="block text-sm font-medium text-gray-700 mb-2">
              Taille de l'équipe
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                👥
              </span>
              <input
                type="number"
                id="teamSize"
                name="teamSize"
                value={formData.teamSize}
                onChange={handleChange}
                min="1"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nombre de membres"
              />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Publication...' : 'Publier la startup'}
          </button>
        </form>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Besoin d'aide ?{' '}
            <a href="#" className="text-blue-600 hover:underline font-medium">
              Contactez-nous
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PublishStartupRightSide;