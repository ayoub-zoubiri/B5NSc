import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getEvents, joinEvent } from '../../redux/slices/eventsSlice';

const EventsGrid = () => {
  const dispatch = useDispatch();
  const { events, isLoading } = useSelector((state) => state.events);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getEvents());
  }, [dispatch]);

  // Refresh events when component mounts or when events change
  useEffect(() => {
    console.log('Events updated:', events.length, 'events loaded');
  }, [events]);

  // Helper function to get category icon based on event title
  const getCategoryIcon = (title) => {
    if (title.toLowerCase().includes('fintech') || title.toLowerCase().includes('finance')) return '💰';
    if (title.toLowerCase().includes('startup') || title.toLowerCase().includes('pitch')) return '💡';
    if (title.toLowerCase().includes('ai') || title.toLowerCase().includes('ia')) return '🤖';
    if (title.toLowerCase().includes('invest')) return '📈';
    if (title.toLowerCase().includes('commerce') || title.toLowerCase().includes('e-commerce')) return '🛒';
    if (title.toLowerCase().includes('digital') || title.toLowerCase().includes('tech')) return '🌐';
    return '📅';
  };

  // Helper function to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return date.toLocaleDateString('fr-FR', options);
  };

  // Handle event registration
  const handleJoinEvent = (eventId) => {
    if (user) {
      console.log('Attempting to join event:', eventId, 'User:', user.id);
      dispatch(joinEvent(eventId));
    } else {
      alert('Veuillez vous connecter pour vous inscrire à un événement');
    }
  };

  // Check if user is already registered for an event
  const isUserRegistered = (event) => {
    if (!user || !event.participants) return false;
    return event.participants.includes(user.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              {/* Category Icon */}
              <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-lg mb-4">
                <span className="text-2xl">{getCategoryIcon(event.title)}</span>
              </div>

              {/* Event Title */}
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {event.title}
              </h3>

              {/* Event Description */}
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Rejoignez-nous pour {event.title.toLowerCase()} - Un événement incontournable de l'écosystème digital marocain.
              </p>

              {/* Event Details */}
              <div className="space-y-2 mb-6">
                {/* Date */}
                <div className="flex items-center text-gray-600 text-sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatDate(event.date)}
                </div>

                {/* Location */}
                <div className="flex items-center text-gray-600 text-sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {event.location}
                </div>

                {/* Participants */}
                <div className="flex items-center text-gray-600 text-sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {event.participants ? event.participants.length : 0} participants inscrits
                </div>
              </div>

              {/* Register Button */}
              <button 
                onClick={() => handleJoinEvent(event.id)}
                disabled={isUserRegistered(event)}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                  isUserRegistered(event)
                    ? 'bg-green-600 text-white cursor-not-allowed'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                {isUserRegistered(event) ? 'Déjà inscrit' : 'S\'inscrire'}
              </button>
              
              {/* Debug info - remove in production */}
              <div className="mt-2 text-xs text-gray-500">
                Event ID: {event.id} | Participants: {event.participants ? event.participants.length : 'null'}
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && events.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">Aucun événement disponible pour le moment</p>
        </div>
      )}
    </div>
  );
};

export default EventsGrid;