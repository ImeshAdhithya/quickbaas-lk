import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import ServiceCategoryGrid from "../components/ServiceCategoryGrid";
import Footer from "../components/Footer";
import TechnicianMap from "../components/TechnicianMap";
import { supabase } from "../services/supabaseClient";
import ServiceRequestsSection from "../components/ServiceRequestsSection";
import {
  MapPin,
  CheckCircle,
  Search,
  Star,
  Crosshair,
  X,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
  ClipboardList,
  Calendar,
  Users,
  Zap,
  Clock,
  ShieldCheck,
  Wrench,
  Home as HomeIcon,
  ChevronRight,
  Headphones,
} from "lucide-react";
import "../styles/HomeownerDashboard.css";

const VALID_TABS = ["services", "requests", "map", "profile", "addresses", "settings"];

export default function HomeownerDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const sidebarRef = useRef(null);

  // Sync active tab with URL query (?tab=...) so browser Back button returns to previous section
  const rawTab = searchParams.get("tab");
  const activeTab = VALID_TABS.includes(rawTab) ? rawTab : "services";

  const handleTabChange = (nextTab) => {
    if (nextTab === activeTab) return;
    if (nextTab === "services") {
      setSearchParams({});
    } else {
      setSearchParams({ tab: nextTab });
    }
  };

  // Navigate back to previous section in browser history (fallback to 'services')
  const handleBackNavigation = () => {
    if (window.history.length > 1 && rawTab) {
      navigate(-1);
    } else {
      handleTabChange("services");
    }
  };

  // Compact icon rail by default; clicking a sidebar icon expands the panel
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [serviceSearch, setServiceSearch] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedServiceLabel, setSelectedServiceLabel] = useState("");

  const [technicians, setTechnicians] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Map Selection States
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);

  // Booking Modal & GPS States
  const [bookingTech, setBookingTech] = useState(null);
  const [homeownerName, setHomeownerName] = useState("Imesh Perera");
  const [issueDescription, setIssueDescription] = useState("");
  const [bookingDate, setBookingDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [timeSlot, setTimeSlot] = useState("09:00 AM - 11:00 AM");
  const [customerAddress, setCustomerAddress] = useState(
    "No. 42, Flower Road, Colombo 07",
  );
  const [customerCoords, setCustomerCoords] = useState({
    lat: 6.9125,
    lng: 79.8608,
  });
  const [submitting, setSubmitting] = useState(false);

  // Collapse sidebar when clicking anywhere outside the sidebar panel
  useEffect(() => {
    if (!sidebarOpen) return;

    const handleClickOutsideSidebar = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutsideSidebar);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideSidebar);
    };
  }, [sidebarOpen]);

  // Reload bookings after creating or paying for a booking
  const loadBookings = async () => {
    const { data: bookingData, error: bookingError } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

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
          .from("technician_profiles")
          .select("*")
          .eq("verification_status", "verified")
          .order("rating", { ascending: false }),
        supabase
          .from("bookings")
          .select("*")
          .order("created_at", { ascending: false }),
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

  // Live service search from top bar
  const handleTopServiceSearch = (value) => {
    setServiceSearch(value);
    if (activeTab !== "services") {
      handleTabChange("services");
    }
  };

  // Expand sidebar on icon click; collapse only when clicking the same active item while expanded
  const handleSidebarIconClick = (tab) => {
    if (sidebarOpen && activeTab === tab) {
      setSidebarOpen(false);
      return;
    }
    setSidebarOpen(true);
    handleTabChange(tab);
  };

  // When a service icon is clicked from the Services tab
  const handleSelectServiceCategory = (service) => {
    setSelectedCategoryId(service.id);
    setSearchQuery(service.filterValue);
    setSelectedServiceLabel(service.filterValue ? service.label : "");
    setSelectedTech(null);
    handleTabChange("map");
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
      alert("GPS not supported on this browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        setCustomerCoords({ lat, lng });
      },
      () => {
        alert("GPS permission denied — using Colombo 07 coordinates");
      },
    );
  };

  // Open Booking Modal for a technician
  const openBookingModal = (tech) => {
    setBookingTech(tech);
    setSelectedTech(tech);
    setIssueDescription("");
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
      status: "requested",
      payment_status: "unpaid",
    };

    const { error } = await supabase.from("bookings").insert([newBooking]);
    setSubmitting(false);

    if (error) {
      alert("Failed to create booking: " + error.message);
      return;
    }

    setBookingTech(null);
    await loadBookings();
    handleTabChange("requests");
  };

  // Simulate payment update in Supabase
  const handleSimulatePayment = async (bookingId) => {
    const { error } = await supabase
      .from("bookings")
      .update({
        payment_status: "paid_simulated",
        payment_method: "card_simulated",
      })
      .eq("id", bookingId);

    if (!error) {
      loadBookings();
    }
  };

  const recentBookings = bookings.slice(0, 2);

  return (
    <div className="dashboard-page">
      <DashboardNavbar
        onTabChange={handleTabChange}
        serviceSearch={serviceSearch}
        onServiceSearchChange={handleTopServiceSearch}
        userName={homeownerName}
      />

      <div className={`dashboard-shell ${sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"}`}>
        {/* Left Navigation Icon Rail & Expandable Sidebar */}
        <aside
          ref={sidebarRef}
          className="dashboard-sidebar"
          aria-label="Sidebar Navigation"
        >
          <div className="sidebar-top-group">
            <nav className="sidebar-nav-list">
              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "services" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("services")}
                title="Services"
              >
                <LayoutGrid size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">Services</span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "requests" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("requests")}
                title="My service request"
              >
                <span className="sidebar-icon-badge-wrap">
                  <ClipboardList size={20} className="sidebar-item-icon" />
                  {!sidebarOpen && bookings.length > 0 && (
                    <span className="sidebar-mini-dot">{bookings.length}</span>
                  )}
                </span>
                <span className="sidebar-item-label">My service request</span>
                {bookings.length > 0 && (
                  <span className="sidebar-badge">{bookings.length}</span>
                )}
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "map" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("map")}
                title="Technicians on Map"
              >
                <MapPin size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">Technicians on Map</span>
              </button>
            </nav>
          </div>

          {/* Sidebar Promo / Quick Start Card (Visible when expanded) */}
          <div className="sidebar-help-card">
            <div className="sidebar-house-illustration">
              <HomeIcon size={34} strokeWidth={1.75} />
            </div>
            <h4>Need help at home?</h4>
            <p>Find verified technicians near you quickly.</p>
            <button
              type="button"
              className="sidebar-cta-btn"
              onClick={() => {
                setSidebarOpen(false);
                handleTabChange("map");
              }}
            >
              Get Started <ArrowRight size={15} />
            </button>
          </div>
        </aside>

        {/* Main Workspace Content */}
        <main className="dashboard-main-workspace">
          <div className="dashboard-container">
            {/* TAB 1: SERVICES (Default View on Login) */}
            {activeTab === "services" && (
              <>
                {/* Welcome Hero Banner */}
                <section className="dashboard-hero-banner">
                  <div className="dashboard-hero-left">
                    <h1 className="welcome-title">Hello, {homeownerName}!</h1>
                    <p className="welcome-subtitle">
                      Choose a service below to locate verified technicians on
                      the live map and book instantly.
                    </p>

                    <div className="account-status-pill">
                      <CheckCircle size={16} />
                      <span>Account Status: Verified Homeowner ✓</span>
                    </div>
                  </div>

                  <div className="dashboard-hero-right">
                    <span className="hero-handwritten-tagline">
                      Your Home.
                      <br />
                      Our Priority.
                    </span>
                    <div className="hero-house-graphic" aria-hidden="true">
                      <HomeIcon size={76} strokeWidth={1.4} />
                    </div>
                  </div>
                </section>

                {/* 4-Card KPI Summary Row */}
                <section className="dashboard-kpi-grid">
                  <button
                    type="button"
                    className="kpi-card kpi-card-clickable"
                    onClick={() => handleTabChange("requests")}
                  >
                    <div className="kpi-icon-box kpi-blue-box">
                      <Calendar size={22} />
                    </div>
                    <div className="kpi-text">
                      <span className="kpi-label">My Requests</span>
                      <strong className="kpi-value">{bookings.length}</strong>
                    </div>
                    <ChevronRight size={18} className="kpi-arrow" />
                  </button>

                  <button
                    type="button"
                    className="kpi-card kpi-card-clickable"
                    onClick={() => handleTabChange("map")}
                  >
                    <div className="kpi-icon-box kpi-soft-blue-box">
                      <Users size={22} />
                    </div>
                    <div className="kpi-text">
                      <span className="kpi-label">Available Technicians Nearby</span>
                      <strong className="kpi-value">
                        {technicians.length > 0 ? `${technicians.length}+` : "100+"}
                      </strong>
                    </div>
                    <ChevronRight size={18} className="kpi-arrow" />
                  </button>

                  <div className="kpi-card">
                    <div className="kpi-icon-box kpi-soft-blue-box">
                      <Zap size={22} />
                    </div>
                    <div className="kpi-text">
                      <span className="kpi-label">Quick Booking</span>
                      <strong className="kpi-subvalue">(2–3 Hours)</strong>
                    </div>
                    <Clock size={22} className="kpi-trailing-icon" />
                  </div>

                  <div className="kpi-card kpi-trusted-card">
                    <div className="kpi-icon-box kpi-green-box">
                      <ShieldCheck size={24} />
                    </div>
                    <div className="kpi-text">
                      <strong className="kpi-trusted-title">
                        Trusted & Verified Professionals
                      </strong>
                      <span className="kpi-trusted-sub">
                        Safe and reliable service
                      </span>
                    </div>
                  </div>
                </section>

                {/* 30-Category Grid */}
                <ServiceCategoryGrid
                  onSelectCategory={handleSelectServiceCategory}
                  searchTerm={serviceSearch}
                  selectedCategoryId={selectedCategoryId}
                  onViewAll={() => {
                    setSearchQuery("");
                    setSelectedServiceLabel("");
                    handleTabChange("map");
                  }}
                />

                {/* Bottom 2-Column Activity & Support Row */}
                <section className="dashboard-bottom-grid">
                  {/* Left: Your Recent Activity */}
                  <div className="recent-activity-card">
                    <div className="recent-activity-header">
                      <div className="recent-activity-title">
                        <Clock size={18} className="recent-clock-icon" />
                        <h3>Your Recent Activity</h3>
                      </div>
                      <button
                        type="button"
                        className="view-all-services-btn"
                        onClick={() => handleTabChange("requests")}
                      >
                        View All <ArrowRight size={15} />
                      </button>
                    </div>

                    {recentBookings.length === 0 ? (
                      <p className="recent-empty-text">
                        No recent service requests yet. Select a category above to book your first technician.
                      </p>
                    ) : (
                      <div className="recent-activity-list">
                        {recentBookings.map((item) => {
                          const isCompleted =
                            item.status === "completed" ||
                            item.payment_status === "paid_simulated";
                          return (
                            <div
                              key={item.id}
                              className="recent-activity-item"
                              onClick={() => handleTabChange("requests")}
                            >
                              <div className="recent-item-left">
                                <div className="recent-item-icon">
                                  <Wrench size={17} />
                                </div>
                                <div>
                                  <h4>{item.service_category} Service Request</h4>
                                  <p>
                                    Requested on {item.booking_date} •{" "}
                                    <span
                                      className={
                                        isCompleted
                                          ? "status-text-completed"
                                          : "status-text-pending"
                                      }
                                    >
                                      {isCompleted ? "Completed" : "Pending"}
                                    </span>
                                  </p>
                                </div>
                              </div>

                              <div className="recent-item-right">
                                <span
                                  className={`activity-pill ${
                                    isCompleted ? "pill-completed" : "pill-pending"
                                  }`}
                                >
                                  {isCompleted ? "Completed" : "Pending"}
                                </span>
                                <ChevronRight size={16} className="kpi-arrow" />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Right: Support CTA Banner */}
                  <div className="dashboard-support-card">
                    <div className="support-card-content">
                      <h3>Need help finding the right technician?</h3>
                      <p>Our support team is here to help you.</p>
                      <button
                        type="button"
                        className="contact-support-btn"
                        onClick={() => handleTabChange("map")}
                      >
                        Contact Support <ArrowRight size={16} />
                      </button>
                    </div>
                    <div className="support-card-badge" aria-hidden="true">
                      <Headphones size={48} strokeWidth={1.6} />
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* TAB 2: MY SERVICE REQUESTS */}
            {activeTab === "requests" && (
              <ServiceRequestsSection
                bookings={bookings}
                onSimulatePayment={handleSimulatePayment}
                onBrowseServices={() => handleTabChange("services")}
              />
            )}

            {/* TAB 3: TECHNICIANS ON MAP & DIRECTORY */}
            {activeTab === "map" && (
              <>
                <div
                  className="welcome-section"
                  style={{ padding: "1.25rem 1.5rem", marginBottom: "1.75rem" }}
                >
                  {selectedServiceLabel && (
                    <div style={{ marginBottom: "0.85rem" }}>
                      <span className="booking-badge" style={{ marginBottom: 0 }}>
                        Showing: {selectedServiceLabel}
                      </span>
                    </div>
                  )}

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
                          setSelectedServiceLabel("");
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
                      <h2>
                        Nearby Technicians on Map ({filteredTechnicians.length})
                      </h2>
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
                    <div
                      className="services-grid-wrapper"
                      style={{ textAlign: "center" }}
                    >
                      <p
                        style={{ color: "var(--text-muted)", marginBottom: "1rem" }}
                      >
                        No verified technicians found for this filter yet.
                      </p>
                      <button
                        type="button"
                        className="find-tech-btn"
                        onClick={() => {
                          setSearchQuery("");
                          setLocationQuery("");
                          setSelectedServiceLabel("");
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
                          className={`technician-card ${selectedTech?.id === tech.id ? "selected-tech-card" : ""}`}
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
                              <span className="price-label">
                                Starting visit fee
                              </span>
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
            {(activeTab === "profile" ||
              activeTab === "addresses" ||
              activeTab === "settings") && (
              <div className="services-grid-wrapper">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "1.25rem",
                  }}
                >
                  <h2 style={{ margin: 0 }}>
                    {activeTab === "profile" && "My Profile"}
                    {activeTab === "addresses" && "Saved Service Addresses"}
                    {activeTab === "settings" && "Account Settings"}
                  </h2>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                </div>

                {activeTab === "profile" && (
                  <div>
                    <p>
                      <strong>Full Name:</strong> {homeownerName}
                    </p>
                    <p>
                      <strong>Account Status:</strong> Verified Homeowner ✓
                    </p>
                    <p>
                      <strong>Default Address:</strong> {customerAddress}
                    </p>
                  </div>
                )}

                {activeTab === "addresses" && (
                  <div className="modal-field" style={{ maxWidth: "480px" }}>
                    <label>Primary Service Address</label>
                    <input
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                    />
                  </div>
                )}

                {activeTab === "settings" && (
                  <div className="modal-field" style={{ maxWidth: "480px" }}>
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

          <Footer />
        </main>
      </div>

      {/* GPS Booking Modal */}
      {bookingTech && (
        <div className="booking-modal-overlay">
          <div className="booking-modal-card">
            <div className="booking-modal-header">
              <div>
                <h3>Book {bookingTech.full_name}</h3>
                <p>
                  {bookingTech.specialty} • {bookingTech.city} (Rs.{" "}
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

            <form
              onSubmit={handleConfirmBooking}
              className="booking-modal-form"
            >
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
                {submitting
                  ? "Confirming Booking..."
                  : "Confirm & Send Booking Request"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}