import Header from './components/Header';
import Hero from './components/Hero';
import IntroSection from './components/IntroSection';
import RoomsSection from './components/RoomsSection';
import ExperienceSection from './components/ExperienceSection';
import DiningSection from './components/DiningSection';
import AmenitiesSection from './components/AmenitiesSection';
import OffersSection from './components/OffersSection';
import GallerySection from './components/GallerySection';
import LocationSection from './components/LocationSection';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import FloatingContactButton from './components/FloatingContactButton';

function App() {
  return (
    <div className="font-sans text-hotel-charcoal bg-hotel-whiteWarm selection:bg-hotel-champagne selection:text-hotel-navy">
      <Header />
      
      <main>
        <Hero />
        <IntroSection />
        <RoomsSection />
        <ExperienceSection />
        <DiningSection />
        <AmenitiesSection />
        <OffersSection />
        <GallerySection />
        <LocationSection />
        <ContactCTA />
      </main>

      <Footer />
      <FloatingContactButton />
    </div>
  );
}

export default App;
