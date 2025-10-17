import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { updateEvent, getEvents, reset } from '../redux/slices/eventsSlice';

const EditEvent = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { events, isLoading, isError, isSuccess, message } = useSelector((state) => state.events);
  
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    location: '',
    description: ''
  });

  // Find the event to edit (handle both string and number IDs)
  const event = events.find(e => e.id == id);
  
  // Debug logging
  console.log('EditEvent - ID from URL:', id, 'Type:', typeof id);
  console.log('EditEvent - Available events:', events.map(e => ({ id: e.id, title: e.title })));
  console.log('EditEvent - Found event:', event);

  useEffect(() => {
    // Load events if not already loaded
    if (events.length === 0) {
      dispatch(getEvents());
    }
  }, [dispatch, events.length]);

  useEffect(() => {
    // Populate form when event is found
    if (event) {
      // Format date for datetime-local input
      const eventDate = new Date(event.date);
      const formattedDate = eventDate.toISOString().slice(0, 16);
      
      setFormData({
        title: event.title || '',
        date: formattedDate,
        location: event.location || '',
        description: event.description || ''
      });
    }
  }, [event]);

  useEffect(() => {
    if (isError) {
      console.error(message);
    }

    if (isSuccess) {
      navigate('/manage-events');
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
    if (!formData.title || !formData.date || !formData.location) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    // Check if date is in the future
    const selectedDate = new Date(formData.date);
    const today = new Date();
    if (selectedDate <= today) {
      alert('La date de l\'événement doit être dans le futur');
      return;
    }

    // Prepare event data
    const eventData = {
      ...event, // Keep existing data like participants
      title: formData.title,
      date: formData.date,
      location: formData.location,
      description: formData.description || `Rejoignez-nous pour ${formData.title} - Un événement exceptionnel de l'écosystème digital marocain.`
    };

    dispatch(updateEvent({ id: id, eventData }));
  };

  if (!event && events.length > 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Événement non trouvé</h1>
            <p className="text-gray-600 mb-4">L'événement avec l'ID {id} n'existe pas.</p>
            <button
              onClick={() => navigate('/manage-events')}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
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
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">✏️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Modifier l'Événement</h1>
                <p className="text-gray-600">Mettre à jour les informations de l'événement</p>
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
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Titre de l'événement *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Ex: Workshop React & Next.js"
                required
              />
            </div>

            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                Date et heure *
              </label>
              <input
                type="datetime-local"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                Lieu *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Ex: Technopark Casablanca"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description (optionnel)
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                placeholder="Décrivez l'événement, les objectifs, le programme..."
              ></textarea>
            </div>

            {/* Show current participants count */}
            {event && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-blue-800 mb-1">Informations actuelles</h3>
                <p className="text-sm text-blue-700">
                  Participants inscrits: {event.participants ? event.participants.length : 0}
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  Note: La modification ne supprimera pas les inscriptions existantes
                </p>
              </div>
            )}

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => navigate('/manage-events')}
                className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Modification...' : 'Modifier l\'événement'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditEvent;