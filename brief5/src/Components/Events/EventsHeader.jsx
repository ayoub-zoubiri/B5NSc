import { useSelector } from 'react-redux';

const EventsHeader = () => {
  const { events } = useSelector((state) => state.events);

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Événements à venir
            </h1>
            <p className="text-gray-600">
              Découvrez les prochains événements de l'écosystème digital marocain
            </p>
          </div>
          <div className="text-right">
            <span className="text-gray-500 text-sm">Total: </span>
            <span className="font-semibold text-gray-800">{events.length} événement{events.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsHeader;