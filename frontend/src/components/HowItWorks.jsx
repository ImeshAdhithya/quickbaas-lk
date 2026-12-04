import { Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const stepsData = [
  {
    number: '01',
    icon: Search,
    titleKey: 'hiwStep1Title',
    descKey: 'hiwStep1Desc',
  },
  {
    number: '02',
    icon: ShieldCheck,
    titleKey: 'hiwStep2Title',
    descKey: 'hiwStep2Desc',
  },
  {
    number: '03',
    icon: CheckCircle2,
    titleKey: 'hiwStep3Title',
    descKey: 'hiwStep3Desc',
  },
];

const HowItWorks = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="how-it-works-card">
        {/* Left Column: Title, Subtitle & Learn More CTA */}
        <div className="how-it-works-intro">
          <span className="sub-title sub-title-line-left">{t('hiwSubTitle')}</span>
          <h2>{t('hiwHeading')}</h2>
          <p>{t('hiwDesc')}</p>
          <button
            type="button"
            className="learn-more-btn"
            onClick={() => navigate('/login')}
          >
            {t('hiwLearnMore')} <ArrowRight size={16} />
          </button>
        </div>

        {/* Right Column: 3 Numbered Step Cards with Arrows */}
        <div className="steps-flow">
          {stepsData.map((step, index) => {
            const IconComp = step.icon;
            return (
              <Fragment key={step.number}>
                <div className="step-card">
                  <span className="step-number-pill">{step.number}</span>
                  <div className="step-icon-circle">
                    <IconComp size={22} />
                  </div>
                  <h3>{t(step.titleKey)}</h3>
                  <p>{t(step.descKey)}</p>
                </div>

                {index < stepsData.length - 1 && (
                  <div className="step-connector-arrow" aria-hidden="true">
                    <ArrowRight size={20} />
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;