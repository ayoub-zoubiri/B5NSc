import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createEvent, reset } from '../redux/slices/eventsSlice';

const AddEvent = () => {
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        location: '',
        description: ''
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading, isError, isSuccess, message } = useSelector((state) => state.events);

    useEffect(() => {
        if (isError) {
            console.error(message);
        }

        if (isSuccess) {
            navigate('/events');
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
            title: formData.title,
            date: formData.date,
            location: formData.location,
            description: formData.description || `Rejoignez-nous pour ${formData.title} - Un événement exceptionnel de l'écosystème digital marocain.`
        };

        dispatch(createEvent(eventData));
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                    {/* Header */}
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                                <span className="text-white text-xl">📅</span>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">Ajouter un Événement</h1>
                                <p className="text-gray-600">Créer un nouvel événement pour la communauté</p>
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

                        <div className="flex space-x-4">
                            <button
                                type="button"
                                onClick={() => navigate('/dashboard')}
                                className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Création...' : 'Créer l\'événement'}
                            </button>
                        </div>
                    </form>

                    {/* Info */}
                    <div className="p-6 bg-gray-50 border-t border-gray-200">
                        <div className="flex items-start space-x-3">
                            <span className="text-blue-500 text-lg">💡</span>
                            <div>
                                <h3 className="text-sm font-medium text-gray-800 mb-1">Conseils</h3>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>• Choisissez un titre accrocheur et descriptif</li>
                                    <li>• Précisez le lieu exact avec l'adresse si possible</li>
                                    <li>• Ajoutez une description détaillée pour attirer plus de participants</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddEvent;