import { Link, useNavigate } from 'react-router-dom';
import {
  Wrench,
  Zap,
  Snowflake,
  Hammer,
  Paintbrush,
  Home,
  Sparkles,
  LayoutGrid,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const categoriesData = [
  { icon: Wrench, titleKey: 'catPlumberTitle', descKey: 'catPlumberDesc' },
  { icon: Zap, titleKey: 'catElectricianTitle', descKey: 'catElectricianDesc' },
  { icon: Snowflake, titleKey: 'catAcTitle', descKey: 'catAcDesc' },
  { icon: Hammer, titleKey: 'catCarpenterTitle', descKey: 'catCarpenterDesc' },
  { icon: Paintbrush, titleKey: 'catPainterTitle', descKey: 'catPainterDesc' },
  { icon: Home, titleKey: 'catMasonTitle', descKey: 'catMasonDesc' },
  { icon: Sparkles, titleKey: 'catCleaningTitle', descKey: 'catCleaningDesc' },
  { icon: LayoutGrid, titleKey: 'catMoreTitle', descKey: 'catMoreDesc' },
];

const Categories = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section className="categories-section" id="services">
      <div className="section-header">
        <div>
          <span className="sub-title sub-title-line-right">{t('catSubTitle')}</span>
          <h2>{t('catHeading')}</h2>
        </div>
        <Link to="/login" className="view-all">
          {t('catViewAll')} <ArrowRight size={16} />
        </Link>
      </div>

      <div className="categories-grid">
        {categoriesData.map((cat, index) => {
          const IconComponent = cat.icon;
          return (
            <div
              key={index}
              className="category-card"
              onClick={() => navigate('/login')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') navigate('/login');
              }}
            >
              <div className="icon-wrapper">
                <IconComponent size={24} />
              </div>
              <h3>{t(cat.titleKey)}</h3>
              <p>{t(cat.descKey)}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;