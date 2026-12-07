import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import HowItWorks from '../components/HowItWorks';
import CtaBanner from '../components/CtaBanner';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Home.css';

const Home = () => {
  const { t } = useLanguage();

  return (
    <div className="home-page">
      <Navbar />
      <main>
        <Hero />
        <div className="home-gradient-canvas">
          {/* Technician Recruitment Banner */}
          <section
            className="tech-join-banner-section"
            aria-label="Technician Registration"
          >
            <div
              className="tech-join-banner-card"
              style={{
                backgroundImage: `url("/technician-join-banner.png")`,
              }}
            >
              <div className="tech-join-banner-overlay" aria-hidden="true" />

              <div className="tech-join-banner-content">
                <h2>Are You a Skilled Technician?</h2>
                <p>
                  Join QuickBaas.lk and connect with more customers, manage
                  bookings, and grow your business across Sri Lanka.
                </p>
              </div>

              <div className="tech-join-banner-action">
                <Link to="/technician-register" className="tech-join-banner-btn">
                  <span>{t('navJoinTech')}</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </section>

          <Categories />
          <HowItWorks />
          <CtaBanner />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;