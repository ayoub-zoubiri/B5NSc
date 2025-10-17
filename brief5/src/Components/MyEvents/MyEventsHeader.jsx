import { useSelector } from 'react-redux';

const MyEventsHeader = () => {
  const { events } = useSelector((state) => state.events);
  const { user } = useSelector((state) => state.auth);

  // Count user's registered events
  const userEventsCount = user && events ?
    events.filter(event => event.participants && event.participants.includes(user.id)).length : 0;

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Mes Événements
            </h1>
            <p className="text-gray-600">
              Gérez vos inscriptions aux événements du Maroc Digital Hub
            </p>
          </div>
          <div className="text-right">
            <span className="text-blue-600 font-medium">
              {userEventsCount} événement{userEventsCount !== 1 ? 's' : ''} inscrit{userEventsCount !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyEventsHeader;