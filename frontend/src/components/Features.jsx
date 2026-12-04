import { ShieldCheck, Tag, Headphones } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const featuresData = [
  {
    icon: ShieldCheck,
    titleKey: 'featVerifiedTitle',
    descKey: 'featVerifiedDesc',
  },
  {
    icon: Tag,
    titleKey: 'featPricingTitle',
    descKey: 'featPricingDesc',
  },
  {
    icon: Headphones,
    titleKey: 'featSupportTitle',
    descKey: 'featSupportDesc',
  },
];

const Features = () => {
  const { t } = useLanguage();

  return (
    <section className="features-banner" id="verified">
      <div className="features-grid">
        {featuresData.map((item, index) => {
          const IconComp = item.icon;
          return (
            <div key={index} className="feature-item">
              <div className="feature-icon-wrapper">
                <IconComp size={20} />
              </div>
              <div className="feature-content">
                <h4>{t(item.titleKey)}</h4>
                <p>{t(item.descKey)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;