import { CheckCircle2 } from 'lucide-react';

export default function HomeownerWelcomeBanner({
  userName = 'Imesh Perera',
  isVerified = true,
  bannerImage = '/homeowner-welcome-banner.jpg',
}) {
  return (
    <section
      className="ho-welcome-banner"
      style={{ backgroundImage: `url(${bannerImage})` }}
      aria-label="Homeowner Welcome Banner"
    >
      <div className="ho-welcome-overlay" />

      <div className="ho-welcome-content">
        <div className="ho-welcome-left">
          <h1 className="ho-welcome-title">
            Hello, <span>{userName}!</span>
          </h1>
          <p className="ho-welcome-subtitle">
            Choose a service below to locate verified technicians on the live map and book instantly.
          </p>

          {isVerified && (
            <div className="ho-verified-badge">
              <CheckCircle2 size={16} className="ho-verified-icon" />
              <span>Account Status: Verified Homeowner</span>
              <span className="ho-verified-tick">✓</span>
            </div>
          )}
        </div>

        <div className="ho-welcome-right" aria-hidden="true">
          <div className="ho-tagline-text">
            <span className="ho-tagline-blue">Your Home.</span>
            <span className="ho-tagline-green">Our Priority.</span>
          </div>
        </div>
      </div>
    </section>
  );
}