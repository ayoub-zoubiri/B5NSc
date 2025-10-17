// Home page components
import HeroSection from '../Components/Home/HeroSection';
import FilterSection from '../Components/Home/FilterSection';
import StartupOfMonth from '../Components/Home/StartupOfMonth';
import StartupsGrid from '../Components/Home/StartupsGrid';
import EventsSection from '../Components/Home/EventsSection';
import CTASection from '../Components/Home/CTASection';

const Home = () => {
  return (
    <div>
      {/* Hero section with main title and illustration */}
      <HeroSection />
      
      {/* Filter bar for searching startups */}
      <FilterSection />
      
      {/* Featured startup of the month */}
      <StartupOfMonth />
      
      {/* Grid of startup cards */}
      <StartupsGrid />
      
      {/* Upcoming events section */}
      <EventsSection />
      
      {/* Call-to-action section */}
      <CTASection />
    </div>
  );
};

export default Home;