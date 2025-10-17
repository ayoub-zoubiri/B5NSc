import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getEvents, leaveEvent } from '../../redux/slices/eventsSlice';

const MyEventsList = ({ activeTab }) => {
  const dispatch = useDispatch();
  const { events, isLoading } = useSelector((state) => state.events);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getEvents());
  }, [dispatch]);

  // Helper function to get category from event title
  const getEventCategory = (title) => {
    if (title.toLowerCase().includes('react') || title.toLowerCase().includes('dev')) return 'Développement';
    if (title.toLowerCase().includes('ai') || title.toLowerCase().includes('ia')) return 'IA & ML';
    if (title.toLowerCase().includes('startup') || title.toLowerCase().includes('pitch')) return 'Startup';
    if (title.toLowerCase().includes('fintech') || title.toLowerCase().includes('finance')) return 'FinTech';
    if (title.toLowerCase().includes('cyber')) return 'Cybersécurité';
    return 'Général';
  };

  // Helper function to get category color
  const getCategoryColor = (category) => {
    const colors = {
      'Développement': 'bg-green-100 text-green-700',
      'IA & ML': 'bg-purple-100 text-purple-700',
      'Startup': 'bg-blue-100 text-blue-700',
      'FinTech': 'bg-yellow-100 text-yellow-700',
      'Cybersécurité': 'bg-orange-100 text-orange-700',
      'Général': 'bg-gray-100 text-gray-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  // Helper function to format date
  const formatEventDate = (dateString) => {
    const date = new Date(dateString);
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric'
    };
    return date.toLocaleDateString('fr-FR', options);
  };

  // Helper function to format time
  const formatEventTime = (dateString) => {
    const date = new Date(dateString);
    const startTime = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const endDate = new Date(date.getTime() + 3 * 60 * 60 * 1000); // Add 3 hours
    const endTime = endDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    return `${startTime} - ${endTime}`;
  };

  // Filter events based on user registration and date
  const getUserEvents = () => {
    if (!user || !events.length) return [];
    
    const userEvents = events.filter(event => 
      event.participants && event.participants.includes(user.id)
    );

    const now = new Date();
    
    if (activeTab === 'upcoming') {
      return userEvents.filter(event => new Date(event.date) >= now);
    } else {
      return userEvents.filter(event => new Date(event.date) < now);
    }
  };

  const userEvents = getUserEvents();

  // Handle leaving an event
  const handleLeaveEvent = (eventId) => {
    if (window.confirm('Êtes-vous sûr de vouloir vous désinscrire de cet événement ?')) {
      dispatch(leaveEvent(eventId));
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Veuillez vous connecter pour voir vos événements</p>
      </div>
    );
  }

  if (userEvents.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">
          {activeTab === 'upcoming' 
            ? 'Vous n\'êtes inscrit à aucun événement à venir' 
            : 'Aucun événement passé trouvé'
          }
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {userEvents.map((event) => {
        const category = getEventCategory(event.title);
        const categoryColor = getCategoryColor(category);
        
        return (
          <div key={event.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColor}`}>
                  {category}
                </span>
              </div>
              <div className="text-right text-sm text-gray-500">
                <div className="font-medium">{formatEventDate(event.date)}</div>
                <div>{formatEventTime(event.date)}</div>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {event.title}
            </h3>

            <div className="flex items-center text-gray-600 text-sm mb-4">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {event.location}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center text-gray-600 text-sm">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {event.participants ? event.participants.length : 0} participants
              </div>
              {activeTab === 'upcoming' && (
                <button 
                  onClick={() => handleLeaveEvent(event.id)}
                  className="text-red-500 hover:text-red-600 text-sm font-medium"
                >
                  Se désinscrire
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyEventsList;