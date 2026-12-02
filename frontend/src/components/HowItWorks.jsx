import { Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

const stepsData = [
  {
    number: '01',
    icon: Search,
    title: 'Search & Book',
    description:
      'Select the service you need, choose your preferred time slot, and book your location.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'Get Verified Pros',
    description:
      'We match you with the highest-rated background-checked professional nearest to your location.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Job Done & Pay',
    description:
      'Relax while the work gets done professionally. Pay securely online or cash upon completion.',
  },
];

const HowItWorks = () => {
  const navigate = useNavigate();

  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="how-it-works-card">
        {/* Left Column: Title, Subtitle & Learn More CTA */}
        <div className="how-it-works-intro">
          <span className="sub-title sub-title-line-left">SIMPLE STEPS</span>
          <h2>How QuickBaas Works</h2>
          <p>
            Get your home repairs sorted in three simple steps without the
            hassle.
          </p>
          <button
            type="button"
            className="learn-more-btn"
            onClick={() => navigate('/login')}
          >
            Learn More <ArrowRight size={16} />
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
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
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