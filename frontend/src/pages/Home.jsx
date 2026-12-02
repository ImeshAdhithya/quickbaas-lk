import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import HowItWorks from '../components/HowItWorks';
import CtaBanner from '../components/CtaBanner';
import Footer from '../components/Footer';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <HowItWorks />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
};

export default Home;