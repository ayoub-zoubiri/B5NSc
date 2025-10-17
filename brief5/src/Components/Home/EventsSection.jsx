import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getEvents } from '../../redux/slices/eventsSlice';

const EventsSection = () => {
  const dispatch = useDispatch();
  const { events, isLoading } = useSelector((state) => state.events);

  useEffect(() => {
    dispatch(getEvents());
  }, [dispatch]);

  // Helper function to format date
  const formatEventDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const months = ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUN', 'JUL', 'AOU', 'SEP', 'OCT', 'NOV', 'DÉC'];
    const month = months[date.getMonth()];
    return { day, month };
  };

  // Helper function to get color based on event index
  const getEventColor = (index) => {
    const colors = ['bg-purple-600', 'bg-orange-500', 'bg-teal-600', 'bg-blue-600', 'bg-red-600'];
    return colors[index % colors.length];
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Événements à venir
          </h2>
          <p className="text-gray-600">
            Ne manquez aucun événement de l'écosystème digital marocain.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {events.slice(0, 3).map((event, index) => {
              const { day, month } = formatEventDate(event.date);
              return (
                <div key={event.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  {/* Date Header */}
                  <div className={`${getEventColor(index)} text-white text-center py-4`}>
                    <div className="text-2xl font-bold">{day}</div>
                    <div className="text-sm">{month}</div>
                  </div>

                  {/* Event Content */}
                  <div className="p-6">
                    <h3 className="font-bold text-gray-800 mb-2">{event.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {event.title} - Rejoignez-nous pour cet événement exceptionnel dans l'écosystème digital marocain.
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-gray-500 text-sm">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span>{event.location}</span>
                      </div>
                      <button 
                        onClick={() => window.location.href = '/events'}
                        className="bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                      >
                        S'inscrire
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!isLoading && events.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucun événement disponible pour le moment</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsSection;