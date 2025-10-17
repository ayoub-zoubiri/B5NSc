import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { updateStartup, getStartups, reset } from '../redux/slices/startupsSlice';

const EditStartup = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { startups, isLoading, isError, isSuccess, message } = useSelector((state) => state.startups);
  
  const [formData, setFormData] = useState({
    name: '',
    sector: '',
    description: '',
    website: '',
    fundingStage: '',
    teamSize: ''
  });

  // Find the startup to edit (handle both string and number IDs)
  const startup = startups.find(s => s.id == id);

  useEffect(() => {
    // Load startups if not already loaded
    if (startups.length === 0) {
      dispatch(getStartups());
    }
  }, [dispatch, startups.length]);

  useEffect(() => {
    // Populate form when startup is found
    if (startup) {
      setFormData({
        name: startup.name || '',
        sector: startup.sector || '',
        description: startup.description || '',
        website: startup.website || '',
        fundingStage: startup.fundingStage || '',
        teamSize: startup.teamSize ? startup.teamSize.toString() : ''
      });
    }
  }, [startup]);

  useEffect(() => {
    if (isError) {
      console.error(message);
    }

    if (isSuccess) {
      navigate('/manage-startups');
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
      teamSize: formData.teamSize ? parseInt(formData.teamSize) : null,
      createdAt: startup.createdAt // Keep original creation date
    };

    dispatch(updateStartup({ id: id, startupData }));
  };

  if (!startup && startups.length > 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Startup non trouvée</h1>
            <p className="text-gray-600 mb-4">La startup avec l'ID {id} n'existe pas.</p>
            <button
              onClick={() => navigate('/manage-startups')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Retour à la gestion
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">✏️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Modifier la Startup</h1>
                <p className="text-gray-600">Mettre à jour les informations de la startup</p>
              </div>
            </div>
          </div>

          {/* Error message */}
          {isError && (
            <div className="mx-6 mt-6 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {message}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Nom de la startup *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nom de votre startup"
                required
              />
            </div>
            
            <div>
              <label htmlFor="sector" className="block text-sm font-medium text-gray-700 mb-2">
                Secteur *
              </label>
              <select
                id="sector"
                name="sector"
                value={formData.sector}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              <input
                type="url"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://votre-startup.com"
              />
            </div>
            
            <div>
              <label htmlFor="fundingStage" className="block text-sm font-medium text-gray-700 mb-2">
                Stade de financement
              </label>
              <select
                id="fundingStage"
                name="fundingStage"
                value={formData.fundingStage}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            
            <div>
              <label htmlFor="teamSize" className="block text-sm font-medium text-gray-700 mb-2">
                Taille de l'équipe
              </label>
              <input
                type="number"
                id="teamSize"
                name="teamSize"
                value={formData.teamSize}
                onChange={handleChange}
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nombre de membres"
              />
            </div>

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => navigate('/manage-startups')}
                className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Modification...' : 'Modifier la startup'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditStartup;