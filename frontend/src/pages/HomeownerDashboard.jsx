import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import ServiceCategoryGrid from "../components/ServiceCategoryGrid";
import Footer from "../components/Footer";
import TechnicianMap from "../components/TechnicianMap";
import { supabase } from "../services/supabaseClient";
import ServiceRequestsSection from "../components/ServiceRequestsSection";
import { useLanguage } from "../context/LanguageContext";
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
  ChevronRight
} from "lucide-react";
import "../styles/HomeownerDashboard.css";
import "../styles/DashboardExtras.css";
import {
  SERVICE_FILTERS,
  SRI_LANKA_DISTRICTS,
  getTechDistrict,
} from "../constants/mapFilters";

const VALID_TABS = [
  "services",
  "requests",
  "map",
  "profile",
  "addresses",
  "settings",
];

export default function HomeownerDashboard() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const sidebarRef = useRef(null);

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

  const handleBackNavigation = () => {
    if (window.history.length > 1 && rawTab) {
      navigate(-1);
    } else {
      handleTabChange("services");
    }
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [serviceSearch, setServiceSearch] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedServiceLabel, setSelectedServiceLabel] = useState("");

  const [technicians, setTechnicians] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);

  const [bookingTech, setBookingTech] = useState(null);
  const [homeownerName, setHomeownerName] = useState("");
  const [homeownerEmail, setHomeownerEmail] = useState("");
  const [homeownerPhone, setHomeownerPhone] = useState("");
  const [nameSaved, setNameSaved] = useState(false);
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

  // Get the logged-in user (name, email, phone). Not logged in -> go to login page
  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;

      if (!user) {
        navigate("/login");
        return;
      }

      setHomeownerName(user.user_metadata?.full_name || user.email);
      setHomeownerEmail(user.email || "");
      setHomeownerPhone(user.user_metadata?.phone || "");
    };

    loadUser();
  }, [navigate]);

  // Log out properly
  const handleLogout = async () => {
    // scope "local" clears this browser's session without needing the network
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) console.error("Logout error:", error);
    // Safety net: remove any leftover Supabase session keys from the browser
    Object.keys(localStorage)
      .filter((key) => key.startsWith("sb-"))
      .forEach((key) => localStorage.removeItem(key));
    navigate("/");
  };

  // Save the changed display name to the user's account
  const handleSaveName = async () => {
    const { error } = await supabase.auth.updateUser({
      data: { full_name: homeownerName.trim() },
    });
    if (!error) {
      setNameSaved(true);
      setTimeout(() => setNameSaved(false), 2000);
    }
  };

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

  const loadBookings = async () => {
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user?.id;
    if (!userId) return;

    const { data: bookingData, error: bookingError } = await supabase
      .from("bookings")
      .select("*")
      .eq("homeowner_id", userId)
      .order("created_at", { ascending: false });

    if (!bookingError && bookingData) {
      setBookings(bookingData);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const initDashboard = async () => {
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData.session?.user?.id;

      const [techRes, bookingRes] = await Promise.all([
        supabase
          .from("technician_profiles")
          .select("*")
          .eq("verification_status", "verified")
          .order("rating", { ascending: false }),
        userId
          ? supabase
              .from("bookings")
              .select("*")
              .eq("homeowner_id", userId)
              .order("created_at", { ascending: false })
          : Promise.resolve({ data: [] }),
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

  const handleTopServiceSearch = (value) => {
    setServiceSearch(value);
    if (activeTab !== "services") {
      handleTabChange("services");
    }
  };

  const handleSidebarIconClick = (tab) => {
    if (sidebarOpen && activeTab === tab) {
      setSidebarOpen(false);
      return;
    }
    setSidebarOpen(true);
    handleTabChange(tab);
  };

  const handleSelectServiceCategory = (service) => {
    setSelectedCategoryId(service.id);
    setSearchQuery(service.filterValue);
    setSelectedServiceLabel(service.filterValue ? service.label : "");
    setSelectedTech(null);
    handleTabChange("map");
  };

  const filteredTechnicians = technicians.filter((tech) => {
    const matchesService =
      !searchQuery ||
      tech.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.full_name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      !locationQuery ||
      getTechDistrict(tech).toLowerCase() === locationQuery.toLowerCase();

    return matchesService && matchesLocation;
  });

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

  const openBookingModal = (tech) => {
    setBookingTech(tech);
    setSelectedTech(tech);
    setIssueDescription("");
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!bookingTech) return;

    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user?.id;
    if (!userId) {
      navigate("/login");
      return;
    }

    setSubmitting(true);
    const newBooking = {
      homeowner_id: userId,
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

  // Bell notifications: every booking that is no longer just "requested"
  const notifications = bookings
    .filter((b) => (b.status || "").toLowerCase() !== "requested")
    .map((b) => ({
      id: `${b.id}:${(b.status || "").toLowerCase()}`,
      technician: b.technician_name,
      service: b.service_category,
      status: (b.status || "").toLowerCase(),
    }));

  return (
    <div className="dashboard-page">
      <DashboardNavbar
        onTabChange={handleTabChange}
        serviceSearch={serviceSearch}
        onServiceSearchChange={handleTopServiceSearch}
        userName={homeownerName}
        onLogout={handleLogout}
        notifications={notifications}
      />

      <div
        className={`dashboard-shell ${sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"}`}
      >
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
                title={t("sideServices")}
              >
                <LayoutGrid size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">{t("sideServices")}</span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "requests" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("requests")}
                title={t("sideRequests")}
              >
                <span className="sidebar-icon-badge-wrap">
                  <ClipboardList size={20} className="sidebar-item-icon" />
                  {!sidebarOpen && bookings.length > 0 && (
                    <span className="sidebar-mini-dot">{bookings.length}</span>
                  )}
                </span>
                <span className="sidebar-item-label">{t("sideRequests")}</span>
                {bookings.length > 0 && (
                  <span className="sidebar-badge">{bookings.length}</span>
                )}
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "map" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("map")}
                title={t("sideMap")}
              >
                <MapPin size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">{t("sideMap")}</span>
              </button>
            </nav>
          </div>

          {/* Sidebar Promo / Quick Start Card */}
          <div className="sidebar-help-card">
            <div className="sidebar-house-illustration">
              <HomeIcon size={34} strokeWidth={1.75} />
            </div>
            <h4>{t("sideHelpTitle")}</h4>
            <p>{t("sideHelpDesc")}</p>
            <button
              type="button"
              className="sidebar-cta-btn"
              onClick={() => {
                setSidebarOpen(false);
                handleTabChange("map");
              }}
            >
              {t("sideGetStarted")} <ArrowRight size={15} />
            </button>
          </div>
        </aside>

        {/* Main Workspace Content */}
        <main className="dashboard-main-workspace">
          <div className="dashboard-container">
            {/* TAB 1: SERVICES */}
            {activeTab === "services" && (
              <>
                <section
                  className="dashboard-hero-banner"
                  style={{
                    backgroundImage: `url("/homeowner-welcome-banner.png")`,
                  }}
                >
                  <div className="dashboard-hero-overlay" aria-hidden="true" />

                  <div className="dashboard-hero-left dashboard-hero-left-shifted">
                    <h1 className="welcome-title">
                      {t("dashHello")}, <span>{homeownerName}!</span>
                    </h1>
                    <p className="welcome-subtitle">{t("dashHeroSub")}</p>

                    <div className="account-status-pill">
                      <CheckCircle size={16} />
                      <span>{t("dashAccountStatus")}</span>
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
                      <span className="kpi-label">{t("dashKpiRequests")}</span>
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
                      <span className="kpi-label">{t("dashKpiNearby")}</span>
                      <strong className="kpi-value">
                        {technicians.length > 0
                          ? `${technicians.length}+`
                          : "100+"}
                      </strong>
                    </div>
                    <ChevronRight size={18} className="kpi-arrow" />
                  </button>

                  <div className="kpi-card">
                    <div className="kpi-icon-box kpi-soft-blue-box">
                      <Zap size={22} />
                    </div>
                    <div className="kpi-text">
                      <span className="kpi-label">{t("dashKpiQuick")}</span>
                      <strong className="kpi-subvalue">
                        {t("dashKpiQuickSub")}
                      </strong>
                    </div>
                    <Clock size={22} className="kpi-trailing-icon" />
                  </div>

                  <div className="kpi-card kpi-trusted-card">
                    <div className="kpi-icon-box kpi-green-box">
                      <ShieldCheck size={24} />
                    </div>
                    <div className="kpi-text">
                      <strong className="kpi-trusted-title">
                        {t("dashKpiTrusted")}
                      </strong>
                      <span className="kpi-trusted-sub">
                        {t("dashKpiTrustedSub")}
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
                  <div className="recent-activity-card">
                    <div className="recent-activity-header">
                      <div className="recent-activity-title">
                        <Clock size={18} className="recent-clock-icon" />
                        <h3>{t("dashRecentTitle")}</h3>
                      </div>
                      <button
                        type="button"
                        className="view-all-services-btn"
                        onClick={() => handleTabChange("requests")}
                      >
                        {t("dashViewAll")} <ArrowRight size={15} />
                      </button>
                    </div>

                    {recentBookings.length === 0 ? (
                      <p className="recent-empty-text">
                        {t("dashRecentEmpty")}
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
                                  <h4>
                                    {item.service_category}{" "}
                                    {t("dashServiceRequestSuffix")}
                                  </h4>
                                  <p>
                                    {t("dashRequestedOn")} {item.booking_date} •{" "}
                                    <span
                                      className={
                                        isCompleted
                                          ? "status-text-completed"
                                          : "status-text-pending"
                                      }
                                    >
                                      {isCompleted
                                        ? t("dashStatusCompleted")
                                        : t("dashStatusPending")}
                                    </span>
                                  </p>
                                </div>
                              </div>

                              <div className="recent-item-right">
                                <span
                                  className={`activity-pill ${
                                    isCompleted
                                      ? "pill-completed"
                                      : "pill-pending"
                                  }`}
                                >
                                  {isCompleted
                                    ? t("dashStatusCompleted")
                                    : t("dashStatusPending")}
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
                  <div
                    className="dashboard-support-card"
                    style={{
                      backgroundImage: `url("/support-banner.png")`,
                    }}
                  >
                    <div className="support-card-overlay" aria-hidden="true" />

                    <div className="support-card-content">
                      <h3>{t("dashSupportTitle")}</h3>
                      <p>{t("dashSupportDesc")}</p>
                      <button
                        type="button"
                        className="contact-support-btn"
                        onClick={() => handleTabChange("map")}
                      >
                        {t("dashContactSupport")} <ArrowRight size={16} />
                      </button>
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
                      <span
                        className="booking-badge"
                        style={{ marginBottom: 0 }}
                      >
                        {t("mapShowing")} {selectedServiceLabel}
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
                        <option value="">{t("mapAllCategories")}</option>
                        {SERVICE_FILTERS.map((service) => (
                          <option key={service.value} value={service.value}>
                            {t(service.labelKey)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="location-input">
                      <MapPin size={18} />
                      <select
                        value={locationQuery}
                        onChange={(e) => setLocationQuery(e.target.value)}
                        className="dashboard-filter-select"
                      >
                        <option value="">{t("mapAllDistricts")}</option>
                        {SRI_LANKA_DISTRICTS.map((district) => (
                          <option key={district} value={district}>
                            {district}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      className="find-tech-btn"
                      onClick={handleDetectGPS}
                    >
                      {t("mapUseLiveGps")}
                    </button>
                  </form>
                </div>

                {/* Live GPS Map Section */}
                <div className="dashboard-section">
                  <div className="section-header">
                    <div>
                      <span className="sub-title">{t("mapRadarSub")}</span>
                      <h2>
                        {t("mapRadarTitle")} ({filteredTechnicians.length})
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
                      <span className="sub-title">{t("mapVerifiedSub")}</span>
                      <h2>{t("mapSelectBookTitle")}</h2>
                    </div>
                  </div>

                  {loading ? (
                    <p>{t("mapLoadingTechs")}</p>
                  ) : filteredTechnicians.length === 0 ? (
                    <div
                      className="services-grid-wrapper"
                      style={{ textAlign: "center" }}
                    >
                      <p
                        style={{
                          color: "var(--text-muted)",
                          marginBottom: "1rem",
                        }}
                      >
                        {t("mapNoTechsFound")}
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
                        {t("mapShowAllTechs")}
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
                              <CheckCircle size={14} color="#15803d" />{" "}
                              {t("mapNicVerified")}
                            </span>
                          </div>
                          <div className="tech-footer">
                            <div>
                              <span className="price-label">
                                {t("mapStartingFee")}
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
                              {t("mapBookNow")}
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
                    {activeTab === "profile" && t("dashProfile")}
                    {activeTab === "addresses" && t("profSavedAddressesTitle")}
                    {activeTab === "settings" && t("dashSettings")}
                  </h2>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> {t("profBackBtn")}
                  </button>
                </div>

                {activeTab === "profile" && (
                  <div>
                    <p>
                      <strong>{t("profFullName")}</strong> {homeownerName}
                    </p>
                    <p>
                      <strong>{t("profEmail")}</strong> {homeownerEmail}
                    </p>
                    <p>
                      <strong>{t("profPhone")}</strong>{" "}
                      {homeownerPhone || t("profNotAdded")}
                    </p>
                    <p>
                      <strong>{t("profAccountStatus")}</strong>{" "}
                      {t("dashVerifiedBadge")}
                    </p>
                    <p>
                      <strong>{t("profDefaultAddress")}</strong>{" "}
                      {customerAddress}
                    </p>
                  </div>
                )}

                {activeTab === "addresses" && (
                  <div className="modal-field" style={{ maxWidth: "480px" }}>
                    <label>{t("profPrimaryAddressLabel")}</label>
                    <input
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                    />
                  </div>
                )}

                {activeTab === "settings" && (
                  <div className="modal-field" style={{ maxWidth: "480px" }}>
                    <label>{t("profDisplayNameLabel")}</label>
                    <input
                      type="text"
                      value={homeownerName}
                      onChange={(e) => setHomeownerName(e.target.value)}
                    />
                    <button
                      type="button"
                      className="find-tech-btn"
                      style={{ marginTop: "0.75rem" }}
                      onClick={handleSaveName}
                    >
                      {nameSaved ? t("profSaved") : t("profSaveName")}
                    </button>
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
                <h3>
                  {t("modalBookTitle")} {bookingTech.full_name}
                </h3>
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
                <label>{t("modalYourName")}</label>
                <input
                  type="text"
                  required
                  value={homeownerName}
                  onChange={(e) => setHomeownerName(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label>{t("modalDescribeIssue")}</label>
                <textarea
                  rows="3"
                  required
                  placeholder={t("modalIssuePlaceholder")}
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label>{t("modalPreferredDate")}</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                  />
                </div>
                <div className="modal-field">
                  <label>{t("modalTimeSlot")}</label>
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
                <label>{t("modalServiceAddress")}</label>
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
                    <Crosshair size={14} /> {t("modalUpdateGps")}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="confirm-booking-btn"
                disabled={submitting}
              >
                {submitting ? t("modalConfirming") : t("modalConfirmBtn")}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}