import Cards from '../components/cards/Cards';
import PricingTable from '../components/cennik/PricingTable';
import Contact from '../components/contact/Contact';
import Footer from '../components/footer/Footer';
import Header from '../components/header/Header';
import HeroService from '../components/hero-service/HeroService';
import Hero from '../components/hero/Hero';


function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <HeroService />
      <Cards />
      <PricingTable />
      <Contact />
      <Footer />
    </>
  );
}

export default HomePage;