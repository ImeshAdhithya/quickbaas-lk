import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import ServiceCategoryGrid from "../components/ServiceCategoryGrid";
import Footer from "../components/Footer";
import TechnicianMap from "../components/TechnicianMap";
import { supabase } from "../services/supabaseClient";
import ServiceRequestsSection from "../components/ServiceRequestsSection";
import { useLanguage } from "../context/LanguageContext";
import { validateSriLankanPhone } from "../utils/validation";
import {
  DASHBOARD_SERVICES_30,
  SRI_LANKA_DISTRICTS_25,
} from "../data/serviceLocations";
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
  AlertCircle,
} from "lucide-react";
import "../styles/HomeownerDashboard.css";

const VALID_TABS = [
  "services",
  "requests",
  "map",
  "profile",
  "addresses",
  "settings",
];

const INITIAL_HOMEOWNER_NOTIFICATIONS = [
  {
    id: 1,
    title: "Welcome to QuickBaas.lk",
    message:
      "Hello! Welcome to QuickBaas. Find verified technicians near you anytime.",
    time: "Just now",
    unread: true,
    targetTab: "services",
  },
];

export default function HomeownerDashboard() {
  const { t } = useLanguage();
  const tRef = useRef(t);
  useEffect(() => {
    tRef.current = t;
  }, [t]);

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
  const [notifications, setNotifications] = useState(
    INITIAL_HOMEOWNER_NOTIFICATIONS,
  );
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);

  const [bookingTech, setBookingTech] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [homeownerName, setHomeownerName] = useState("Supun Perera");
  const [homeownerPhone, setHomeownerPhone] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [userEmail, setUserEmail] = useState("");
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

  useEffect(() => {
    let isMounted = true;

    const applyAuthUser = (authUser) => {
      if (!authUser || !isMounted) return;
      const googleFullName =
        authUser.user_metadata?.full_name ||
        authUser.user_metadata?.name ||
        authUser.email?.split("@")[0] ||
        "Homeowner";

      setCurrentUserId(authUser.id);
      setHomeownerName(googleFullName);
      setUserEmail(authUser.email || "");

      localStorage.setItem(
        "qb_current_user",
        JSON.stringify({
          id: authUser.id,
          role: "homeowner",
          fullName: googleFullName,
          email: authUser.email || "",
          avatarUrl: authUser.user_metadata?.avatar_url || "",
          authProvider: "google",
        }),
      );
    };

    const syncAuthUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data?.user) {
        applyAuthUser(data.user);
        return;
      }

      try {
        const savedUserRaw = localStorage.getItem("qb_current_user");
        if (savedUserRaw && isMounted) {
          const savedUser = JSON.parse(savedUserRaw);
          if (savedUser?.role === "homeowner") {
            if (savedUser?.id) setCurrentUserId(savedUser.id);
            if (savedUser?.fullName) setHomeownerName(savedUser.fullName);
            if (savedUser?.email) setUserEmail(savedUser.email);
            if (savedUser?.phone) setHomeownerPhone(savedUser.phone);
          }
        }
      } catch {
        // Fallback to default state
      }
    };

    syncAuthUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          applyAuthUser(session.user);
        } else {
          setCurrentUserId(null);
        }
      },
    );

    return () => {
      isMounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore sign out network error during local fallback
    }
    try {
      const savedUserRaw = localStorage.getItem("qb_current_user");
      const savedUser = savedUserRaw ? JSON.parse(savedUserRaw) : null;
      if (!savedUser || savedUser.role === "homeowner") {
        localStorage.removeItem("qb_current_user");
      }
    } catch {
      localStorage.removeItem("qb_current_user");
    }
    setCurrentUserId(null);
    navigate("/");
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
    const { data: bookingData, error: bookingError } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (!bookingError && bookingData) {
      setBookings(bookingData);
    }
  };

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

    const channel = supabase
      .channel("homeowner-live-sync")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "technician_profiles" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const newTech = payload.new;
            if (newTech?.verification_status === "verified") {
              setTechnicians((prev) => {
                if (prev.some((t) => t.id === newTech.id)) return prev;
                return [newTech, ...prev];
              });
            }
          } else if (payload.eventType === "UPDATE") {
            const updatedTech = payload.new;
            setTechnicians((prev) =>
              prev.map((t) => (t.id === updatedTech.id ? updatedTech : t)),
            );
          } else if (payload.eventType === "DELETE") {
            const deletedTechId = payload.old?.id;
            if (deletedTechId) {
              setTechnicians((prev) =>
                prev.filter((t) => t.id !== deletedTechId),
              );
            }
          }
        },
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "bookings" },
        (payload) => {
          const updatedBooking = payload.new;
          const previousBooking = payload.old;

          setBookings((prev) =>
            prev.map((b) => (b.id === updatedBooking.id ? updatedBooking : b)),
          );

          if (
            updatedBooking?.status &&
            updatedBooking.status !== previousBooking?.status
          ) {
            const translate = tRef.current;
            const techName = updatedBooking.technician_name || "Technician";
            const serviceName = updatedBooking.service_category || "Service";

            let titleKey = null;
            let msgKey = null;

            if (updatedBooking.status === "cancelled") {
              titleKey = "notifBookingCancelledTitle";
              msgKey = "notifBookingCancelledMsg";
            } else if (updatedBooking.status === "accepted") {
              titleKey = "notifBookingAcceptedTitle";
              msgKey = "notifBookingAcceptedMsg";
            } else if (updatedBooking.status === "completed") {
              titleKey = "notifBookingCompletedTitle";
              msgKey = "notifBookingCompletedMsg";
            }

            if (titleKey && msgKey) {
              const formattedMessage = translate(msgKey)
                .replace("{technician}", techName)
                .replace("{service}", serviceName);

              setNotifications((prev) => [
                {
                  id: `${updatedBooking.id}-${updatedBooking.status}-${Date.now()}`,
                  title: translate(titleKey),
                  message: formattedMessage,
                  time: translate("notifJustNow"),
                  unread: true,
                  targetTab: "requests",
                },
                ...prev,
              ]);
            }
          }
        },
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleNotificationClick = (notif) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n)),
    );
    if (notif.targetTab) {
      handleTabChange(notif.targetTab);
    }
  };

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
      tech.specialty?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.full_name?.toLowerCase().includes(searchQuery.toLowerCase());

    const techLocation = `${tech.district || ""} ${tech.city || ""}`.toLowerCase();
    const matchesLocation =
      !locationQuery || techLocation.includes(locationQuery.toLowerCase());

    return matchesService && matchesLocation;
  });

  const selectedDistrictObj = SRI_LANKA_DISTRICTS_25.find(
    (d) => d.name.toLowerCase() === locationQuery.toLowerCase(),
  );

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
    setBookingError("");
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!bookingTech) return;

    if (!homeownerPhone.trim()) {
      setBookingError(
        t("techErrorPhone") ||
          "Mobile number is required. Please enter a valid Sri Lankan mobile number (e.g., +94 7X XXX XXXX or 07X XXX XXXX).",
      );
      return;
    }

    const phoneResult = validateSriLankanPhone(homeownerPhone);
    if (!phoneResult.isValid) {
      setBookingError(
        t("techErrorPhone") ||
          "Please enter a valid Sri Lankan phone number (e.g., +94 7X XXX XXXX or 07X XXX XXXX).",
      );
      return;
    }

    setBookingError("");
    setHomeownerPhone(phoneResult.normalized);

    setSubmitting(true);
    let activeUserId = currentUserId;
    if (!activeUserId) {
      const { data: authData } = await supabase.auth.getUser();
      activeUserId = authData?.user?.id || null;
    }

    const newBooking = {
      homeowner_id: activeUserId,
      homeowner_name: homeownerName,
      homeowner_phone: phoneResult.normalized,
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

    const sentMsg = t("notifBookingSentMsg")
      .replace("{service}", bookingTech.specialty)
      .replace("{technician}", bookingTech.full_name);

    setNotifications((prev) => [
      {
        id: Date.now(),
        title: t("notifBookingSentTitle"),
        message: sentMsg,
        time: t("notifJustNow"),
        unread: true,
        targetTab: "requests",
      },
      ...prev,
    ]);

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

  const getActivityStatusInfo = (status) => {
    if (status === "completed") {
      return {
        label: t("dashStatusCompleted") || "Completed",
        textClass: "status-text-completed",
        pillClass: "pill-completed",
        customPillStyle: null,
      };
    }
    if (status === "accepted") {
      return {
        label: t("techStatusConfirmed") || "Accepted",
        textClass: "status-text-completed",
        pillClass: "pill-completed",
        customPillStyle: { backgroundColor: "#dbeafe", color: "#1d4ed8" },
      };
    }
    if (status === "in_progress") {
      return {
        label: "In Progress",
        textClass: "status-text-completed",
        pillClass: "pill-completed",
        customPillStyle: { backgroundColor: "#e0e7ff", color: "#4338ca" },
      };
    }
    if (status === "cancelled") {
      return {
        label: "Cancelled",
        textClass: "status-text-pending",
        pillClass: "pill-pending",
        customPillStyle: { backgroundColor: "#fee2e2", color: "#b91c1c" },
      };
    }
    return {
      label: "Requested",
      textClass: "status-text-pending",
      pillClass: "pill-pending",
      customPillStyle: null,
    };
  };

  return (
    <div className="dashboard-page">
      <DashboardNavbar
        onTabChange={handleTabChange}
        onLogout={handleLogout}
        serviceSearch={serviceSearch}
        onServiceSearchChange={handleTopServiceSearch}
        userName={homeownerName}
        showNotifications={true}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onNotificationClick={handleNotificationClick}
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
                          const statusInfo = getActivityStatusInfo(item.status);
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
                                    <span className={statusInfo.textClass}>
                                      {statusInfo.label}
                                    </span>
                                  </p>
                                </div>
                              </div>

                              <div className="recent-item-right">
                                <span
                                  className={`activity-pill ${statusInfo.pillClass}`}
                                  style={statusInfo.customPillStyle || undefined}
                                >
                                  {statusInfo.label}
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
                <div className="welcome-section map-filter-banner">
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
                    {/* All 30 Service Categories */}
                    <div className="search-input">
                      <Search size={18} />
                      <select
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setSelectedServiceLabel("");
                          setSelectedTech(null);
                        }}
                        className="dashboard-filter-select"
                        aria-label="Filter by service category"
                      >
                        <option value="">{t("mapAllCategories")}</option>
                        {DASHBOARD_SERVICES_30.map((srv) => (
                          <option key={srv.id} value={srv.filterValue}>
                            {t(srv.labelKey)}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* All 25 Sri Lankan Districts */}
                    <div className="location-input">
                      <MapPin size={18} />
                      <select
                        value={locationQuery}
                        onChange={(e) => {
                          setLocationQuery(e.target.value);
                          setSelectedTech(null);
                        }}
                        className="dashboard-filter-select"
                        aria-label="Filter by district"
                      >
                        <option value="">
                          {t("techSelectDistrict") || "All Districts (25)"}
                        </option>
                        {SRI_LANKA_DISTRICTS_25.map((dist) => (
                          <option key={dist.name} value={dist.name}>
                            {dist.name}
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
                    customCenter={selectedDistrictObj?.coords || null}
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
                      {filteredTechnicians.map((tech) => {
                        const isOnline = tech.is_available !== false;
                        const ratingValue = Number(tech.rating ?? 0);
                        return (
                          <div
                            key={tech.id}
                            className={`technician-card ${selectedTech?.id === tech.id ? "selected-tech-card" : ""}`}
                            onClick={() => setSelectedTech(tech)}
                          >
                            <div className="tech-header">
                              <div className="tech-details">
                                <div className="tech-name-status-row">
                                  <h4>{tech.full_name}</h4>
                                  <span
                                    className={`tech-presence-pill ${
                                      isOnline ? "is-online" : "is-offline"
                                    }`}
                                    title={
                                      isOnline
                                        ? "Technician is Online and available now"
                                        : "Technician is currently Offline"
                                    }
                                  >
                                    <span className="tech-presence-dot" />
                                    {isOnline ? "Online" : "Offline"}
                                  </span>
                                </div>
                                <p className="tech-role">{tech.specialty}</p>
                              </div>
                              <div className="tech-rating">
                                {ratingValue > 0 ? (
                                  <>
                                    <Star
                                      size={14}
                                      fill="#fbbf24"
                                      color="#fbbf24"
                                    />
                                    <span>{ratingValue.toFixed(1)}</span>
                                  </>
                                ) : (
                                  <span>New</span>
                                )}
                              </div>
                            </div>
                            <div className="tech-meta">
                              <span>
                                <MapPin size={14} /> {tech.district || tech.city}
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
                        );
                      })}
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
                    {userEmail && (
                      <p>
                        <strong>Email:</strong> {userEmail}
                      </p>
                    )}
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
                  {bookingTech.specialty} •{" "}
                  {bookingTech.district || bookingTech.city} (Rs.{" "}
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
              {bookingError && (
                <div
                  role="alert"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    backgroundColor: "#fee2e2",
                    color: "#b91c1c",
                    padding: "0.7rem 0.9rem",
                    borderRadius: "0.65rem",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                  }}
                >
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                  <span>{bookingError}</span>
                </div>
              )}

              <div className="modal-row">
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
                  <label>
                    {t("techPhoneLabel") || "Mobile Number"}{" "}
                    <span style={{ color: "#dc2626" }}>*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder={t("techPhonePlaceholder") || "+94 7X XXX XXXX"}
                    value={homeownerPhone}
                    onChange={(e) => {
                      setHomeownerPhone(e.target.value);
                      if (bookingError) setBookingError("");
                    }}
                  />
                </div>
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