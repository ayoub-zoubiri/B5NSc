import { useState } from 'react';
import { useSelector } from 'react-redux';

const FilterSection = () => {
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const { startups } = useSelector((state) => state.startups);

  // Get unique sectors from startups
  const sectors = [...new Set(startups.map(startup => startup.sector))];
  
  // Common Moroccan cities
  const cities = ['Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir', 'Salé'];

  const handleSearch = () => {
    // Scroll to startups section with filters applied
    const startupsSection = document.querySelector('#startups-section');
    if (startupsSection) {
      startupsSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // You can add filter logic here or pass filters to parent component
    console.log('Searching with filters:', { selectedSector, selectedCity });
  };

  return (
    <section className="bg-gray-50 py-8 px-6" id="filter-section">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-gray-700 font-medium">Filtrer par:</span>
          
          <select 
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tous les secteurs</option>
            {sectors.map(sector => (
              <option key={sector} value={sector}>{sector}</option>
            ))}
          </select>

          <select 
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Toutes les villes</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>

          <button 
            onClick={handleSearch}
            className="bg-teal-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-600 transition-colors"
          >
            Rechercher
          </button>
          
          {(selectedSector || selectedCity) && (
            <button 
              onClick={() => {
                setSelectedSector('');
                setSelectedCity('');
              }}
              className="text-gray-500 hover:text-gray-700 text-sm font-medium"
            >
              Réinitialiser
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default FilterSection;