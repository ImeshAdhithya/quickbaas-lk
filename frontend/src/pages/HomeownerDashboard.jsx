import { useState, useEffect } from 'react';
import DashboardNavbar from '../components/DashboardNavbar';
import ServiceCategoryGrid from '../components/ServiceCategoryGrid';
import Footer from '../components/Footer';
import TechnicianMap from '../components/TechnicianMap';
import { supabase } from '../services/supabaseClient';
import {
  MapPin,
  CheckCircle,
  Search,
  Star,
  Shield,
  Crosshair,
  X,
  CreditCard,
  ArrowLeft,
} from 'lucide-react';
import '../styles/HomeownerDashboard.css';

export default function HomeownerDashboard() {
  // Active Dashboard Tab ('services' is default on login)
  const [activeTab, setActiveTab] = useState('services');
  const [selectedServiceLabel, setSelectedServiceLabel] = useState('');

  const [technicians, setTechnicians] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Map Selection States
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState(null);

  // Booking Modal & GPS States
  const [bookingTech, setBookingTech] = useState(null);
  const [homeownerName, setHomeownerName] = useState('Imesh Perera');
  const [issueDescription, setIssueDescription] = useState('');
  const [bookingDate, setBookingDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [timeSlot, setTimeSlot] = useState('09:00 AM - 11:00 AM');
  const [customerAddress, setCustomerAddress] = useState('No. 42, Flower Road, Colombo 07');
  const [customerCoords, setCustomerCoords] = useState({ lat: 6.9125, lng: 79.8608 });
  const [submitting, setSubmitting] = useState(false);

  // Reload bookings after creating or paying for a booking
  const loadBookings = async () => {
    const { data: bookingData, error: bookingError } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (!bookingError && bookingData) {
      setBookings(bookingData);
    }
  };

  // Initial load of verified technicians & bookings
  useEffect(() => {
    let isMounted = true;

    const initDashboard = async () => {
      const [techRes, bookingRes] = await Promise.all([
        supabase
          .from('technician_profiles')
          .select('*')
          .eq('verification_status', 'verified')
          .order('rating', { ascending: false }),
        supabase
          .from('bookings')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      if (!isMounted) return;
      if (!techRes.error && techRes.data) setTechnicians(techRes.data);
      if (!bookingRes.error && bookingRes.data) setBookings(bookingRes.data);
      setLoading(false);
    };

    initDashboard();
    return () => {
      isMounted = false;
    };
  }, []);

  // When a service icon is clicked from the Services tab
  const handleSelectServiceCategory = (service) => {
    setSearchQuery(service.filterValue);
    setSelectedServiceLabel(service.filterValue ? service.label : '');
    setSelectedTech(null);
    setActiveTab('map');
  };

  // Filter technicians by service specialty or city
  const filteredTechnicians = technicians.filter((tech) => {
    const matchesService =
      !searchQuery ||
      tech.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.full_name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      !locationQuery ||
      tech.city.toLowerCase().includes(locationQuery.toLowerCase());

    return matchesService && matchesLocation;
  });

  // Detect Homeowner Live GPS Location
  const handleDetectGPS = () => {
    if (!navigator.geolocation) {
      alert('GPS not supported on this browser');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        setCustomerCoords({ lat, lng });
      },
      () => {
        alert('GPS permission denied — using Colombo 07 coordinates');
      }
    );
  };

  // Open Booking Modal for a technician
  const openBookingModal = (tech) => {
    setBookingTech(tech);
    setSelectedTech(tech);
    setIssueDescription('');
  };

  // Submit new booking to Supabase
  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!bookingTech) return;

    setSubmitting(true);
    const newBooking = {
      homeowner_name: homeownerName,
      technician_id: bookingTech.id,
      technician_name: bookingTech.full_name,
      service_category: bookingTech.specialty,
      issue_description: issueDescription,
      booking_date: bookingDate,
      time_slot: timeSlot,
      customer_address: customerAddress,
      customer_lat: customerCoords.lat,
      customer_lng: customerCoords.lng,
      estimated_amount: bookingTech.base_rate,
      status: 'requested',
      payment_status: 'unpaid',
    };

    const { error } = await supabase.from('bookings').insert([newBooking]);
    setSubmitting(false);

    if (error) {
      alert('Failed to create booking: ' + error.message);
      return;
    }

    setBookingTech(null);
    await loadBookings();
    setActiveTab('requests');
  };

  // Simulate payment update in Supabase
  const handleSimulatePayment = async (bookingId) => {
    const { error } = await supabase
      .from('bookings')
      .update({ payment_status: 'paid_simulated', payment_method: 'card_simulated' })
      .eq('id', bookingId);

    if (!error) {
      loadBookings();
    }
  };

  return (
    <div className="dashboard-page">
      <DashboardNavbar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        bookingCount={bookings.length}
        userName={homeownerName}
      />

      <div className="dashboard-container">
        {/* TAB 1: SERVICES (Default View on Login) */}
        {activeTab === 'services' && (
          <>
            <div className="welcome-section">
              <div className="welcome-header">
                <div>
                  <h1 className="welcome-title">Hello, {homeownerName}!</h1>
                  <p className="welcome-subtitle">
                    Choose a service below to locate verified technicians on the live map and book instantly.
                  </p>
                </div>

                <div className="status-badge">
                  <Shield size={20} color="#15803d" />
                  <div>
                    <span className="status-label">ACCOUNT STATUS</span>
                    <span className="status-val">Verified Homeowner ✓</span>
                  </div>
                </div>
              </div>
            </div>

            <ServiceCategoryGrid onSelectCategory={handleSelectServiceCategory} />
          </>
        )}

        {/* TAB 2: MY SERVICE REQUESTS */}
        {activeTab === 'requests' && (
          <div className="dashboard-section">
            <div className="section-header">
              <div>
                <span className="sub-title">YOUR SERVICE REQUESTS</span>
                <h2>Active & Recent Bookings ({bookings.length})</h2>
              </div>
            </div>

            {bookings.length === 0 ? (
              <div className="services-grid-wrapper" style={{ textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  You don&apos;t have any service requests yet.
                </p>
                <button
                  type="button"
                  className="find-tech-btn"
                  onClick={() => setActiveTab('services')}
                >
                  Browse Services
                </button>
              </div>
            ) : (
              <div className="bookings-stack">
                {bookings.map((b) => (
                  <div key={b.id} className="active-booking-card">
                    <div className="active-booking-info">
                      <span className="booking-badge">{b.status}</span>
                      <span className="service-tag">
                        • {b.service_category} ({b.booking_date} | {b.time_slot})
                      </span>
                      <h3>Technician: {b.technician_name}</h3>
                      <p>
                        <strong>Issue:</strong> {b.issue_description} —{' '}
                        <strong>Address:</strong> {b.customer_address}
                      </p>
                      <p style={{ marginTop: '0.35rem', fontSize: '0.85rem' }}>
                        Estimated Fee: <strong>Rs. {Number(b.estimated_amount).toLocaleString()}</strong>{' '}
                        | Payment:{' '}
                        <strong style={{ color: b.payment_status === 'paid_simulated' ? '#15803d' : '#b45309' }}>
                          {b.payment_status === 'paid_simulated' ? 'Paid (Simulated) ✓' : 'Unpaid'}
                        </strong>
                      </p>
                    </div>

                    <div className="active-booking-actions">
                      {b.payment_status !== 'paid_simulated' && (
                        <button
                          type="button"
                          className="book-now-btn"
                          onClick={() => handleSimulatePayment(b.id)}
                        >
                          <CreditCard size={15} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                          Pay Rs. {Number(b.estimated_amount).toLocaleString()}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: TECHNICIANS ON MAP & DIRECTORY */}
        {activeTab === 'map' && (
          <>
            <div className="welcome-section" style={{ padding: '1.25rem 1.5rem', marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="logout-btn"
                  onClick={() => setActiveTab('services')}
                >
                  <ArrowLeft size={16} /> Back to All Services
                </button>

                {selectedServiceLabel && (
                  <span className="booking-badge" style={{ marginBottom: 0 }}>
                    Showing: {selectedServiceLabel}
                  </span>
                )}
              </div>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="dashboard-search-box"
              >
                <div className="search-input">
                  <Search size={18} />
                  <select
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSelectedServiceLabel('');
                    }}
                    className="dashboard-filter-select"
                  >
                    <option value="">All Service Categories</option>
                    <option value="Plumber">Plumbing & Pipework</option>
                    <option value="Electrician">Electrical Wiring</option>
                    <option value="AC">AC & HVAC Repair</option>
                    <option value="Carpenter">Carpentry & Masonry</option>
                    <option value="Masonry">Masonry</option>
                    <option value="Tile">Tile</option>
                    <option value="Painter">Painters</option>
                    <option value="CCTV">CCTV</option>
                  </select>
                </div>

                <div className="location-input">
                  <MapPin size={18} />
                  <select
                    value={locationQuery}
                    onChange={(e) => setLocationQuery(e.target.value)}
                    className="dashboard-filter-select"
                  >
                    <option value="">All Cities (Sri Lanka)</option>
                    <option value="Colombo">Colombo</option>
                    <option value="Nugegoda">Nugegoda</option>
                    <option value="Dehiwala">Dehiwala</option>
                    <option value="Maharagama">Maharagama</option>
                    <option value="Rajagiriya">Rajagiriya</option>
                    <option value="Battaramulla">Battaramulla</option>
                  </select>
                </div>

                <button
                  type="button"
                  className="find-tech-btn"
                  onClick={handleDetectGPS}
                >
                  Use My Live GPS
                </button>
              </form>
            </div>

            {/* Live GPS Map Section */}
            <div className="dashboard-section">
              <div className="section-header">
                <div>
                  <span className="sub-title">LIVE TECHNICIAN RADAR</span>
                  <h2>Nearby Technicians on Map ({filteredTechnicians.length})</h2>
                </div>
              </div>

              <TechnicianMap
                technicians={filteredTechnicians}
                selectedTech={selectedTech}
                onSelectTech={(tech) => setSelectedTech(tech)}
                onBookTech={(tech) => openBookingModal(tech)}
              />
            </div>

            {/* Technicians Directory Cards */}
            <div className="dashboard-section">
              <div className="section-header">
                <div>
                  <span className="sub-title">VERIFIED PROFESSIONALS</span>
                  <h2>Select & Book a Technician</h2>
                </div>
              </div>

              {loading ? (
                <p>Loading verified technicians from database...</p>
              ) : filteredTechnicians.length === 0 ? (
                <div className="services-grid-wrapper" style={{ textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    No verified technicians found for this filter yet.
                  </p>
                  <button
                    type="button"
                    className="find-tech-btn"
                    onClick={() => {
                      setSearchQuery('');
                      setLocationQuery('');
                      setSelectedServiceLabel('');
                    }}
                  >
                    Show All Technicians
                  </button>
                </div>
              ) : (
                <div className="technicians-grid">
                  {filteredTechnicians.map((tech) => (
                    <div
                      key={tech.id}
                      className={`technician-card ${selectedTech?.id === tech.id ? 'selected-tech-card' : ''}`}
                      onClick={() => setSelectedTech(tech)}
                    >
                      <div className="tech-header">
                        <div className="tech-details">
                          <h4>{tech.full_name}</h4>
                          <p className="tech-role">{tech.specialty}</p>
                        </div>
                        <div className="tech-rating">
                          <Star size={14} fill="#fbbf24" color="#fbbf24" />
                          <span>{tech.rating}</span>
                        </div>
                      </div>
                      <div className="tech-meta">
                        <span>
                          <MapPin size={14} /> {tech.city}
                        </span>
                        <span>
                          <CheckCircle size={14} color="#15803d" /> NIC Verified
                        </span>
                      </div>
                      <div className="tech-footer">
                        <div>
                          <span className="price-label">Starting visit fee</span>
                          <span className="price-value">
                            Rs. {Number(tech.base_rate).toLocaleString()}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="book-now-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            openBookingModal(tech);
                          }}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* PROFILE DROPDOWN VIEWS */}
        {(activeTab === 'profile' || activeTab === 'addresses' || activeTab === 'settings') && (
          <div className="services-grid-wrapper">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ margin: 0 }}>
                {activeTab === 'profile' && 'My Profile'}
                {activeTab === 'addresses' && 'Saved Service Addresses'}
                {activeTab === 'settings' && 'Account Settings'}
              </h2>
              <button
                type="button"
                className="logout-btn"
                onClick={() => setActiveTab('services')}
              >
                <ArrowLeft size={16} /> Back to Services
              </button>
            </div>

            {activeTab === 'profile' && (
              <div>
                <p><strong>Full Name:</strong> {homeownerName}</p>
                <p><strong>Account Status:</strong> Verified Homeowner ✓</p>
                <p><strong>Default Address:</strong> {customerAddress}</p>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="modal-field" style={{ maxWidth: '480px' }}>
                <label>Primary Service Address</label>
                <input
                  type="text"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                />
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="modal-field" style={{ maxWidth: '480px' }}>
                <label>Display Name</label>
                <input
                  type="text"
                  value={homeownerName}
                  onChange={(e) => setHomeownerName(e.target.value)}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* GPS Booking Modal */}
      {bookingTech && (
        <div className="booking-modal-overlay">
          <div className="booking-modal-card">
            <div className="booking-modal-header">
              <div>
                <h3>Book {bookingTech.full_name}</h3>
                <p>
                  {bookingTech.specialty} • {bookingTech.city} (Rs.{' '}
                  {Number(bookingTech.base_rate).toLocaleString()})
                </p>
              </div>
              <button
                type="button"
                className="close-modal-btn"
                onClick={() => setBookingTech(null)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="booking-modal-form">
              <div className="modal-field">
                <label>Your Name</label>
                <input
                  type="text"
                  required
                  value={homeownerName}
                  onChange={(e) => setHomeownerName(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label>Describe the Issue</label>
                <textarea
                  rows="3"
                  required
                  placeholder="e.g., Kitchen sink pipe leaking urgently..."
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                  />
                </div>
                <div className="modal-field">
                  <label>Time Slot</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                  >
                    <option>09:00 AM - 11:00 AM</option>
                    <option>11:30 AM - 01:30 PM</option>
                    <option>02:30 PM - 04:30 PM</option>
                    <option>05:00 PM - 07:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="modal-field">
                <label>Service Address & GPS Pin</label>
                <input
                  type="text"
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                />
                <div className="gps-capture-row">
                  <span>
                    📍 Lat: {customerCoords.lat}, Lng: {customerCoords.lng}
                  </span>
                  <button
                    type="button"
                    className="gps-detect-btn"
                    onClick={handleDetectGPS}
                  >
                    <Crosshair size={14} /> Update Live GPS
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="confirm-booking-btn"
                disabled={submitting}
              >
                {submitting ? 'Confirming Booking...' : 'Confirm & Send Booking Request'}
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}