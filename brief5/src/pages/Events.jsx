// Events page components
import EventsHeader from '../Components/Events/EventsHeader';
import EventsFilters from '../Components/Events/EventsFilters';
import EventsGrid from '../Components/Events/EventsGrid';

const Events = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header with title and description */}
      <EventsHeader />
      
      {/* Filters and search section */}
      <EventsFilters />
      
      {/* Grid of event cards */}
      <EventsGrid />
    </div>
  );
};

export default Events;