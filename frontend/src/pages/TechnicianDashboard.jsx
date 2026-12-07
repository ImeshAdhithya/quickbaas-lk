import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { supabase } from "../services/supabaseClient";
import {
  LayoutGrid,
  Briefcase,
  Calendar,
  Wallet,
  Star,
  Headphones,
  CheckCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Clock,
  MapPin,
  Wrench,
  Zap,
  User,
  TrendingUp,
  Phone,
  Mail,
  ShieldCheck,
} from "lucide-react";
import "../styles/HomeownerDashboard.css";
import "../styles/TechnicianDashboard.css";

const VALID_TABS = [
  "overview",
  "jobs",
  "availability",
  "earnings",
  "reviews",
  "support",
  "profile",
  "settings",
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: "Welcome to QuickBaas.lk",
    message: "Your technician profile is live on the customer radar.",
    time: "Just now",
    unread: true,
    targetTab: "overview",
  },
];

const getSavedTech = () => {
  try {
    const savedRaw =
      localStorage.getItem("qb_registered_tech") ||
      localStorage.getItem("qb_current_user");
    if (savedRaw) {
      const parsed = JSON.parse(savedRaw);
      if (parsed?.role === "technician") return parsed;
    }
  } catch {
    // Fallback to default state
  }
  return null;
};

const formatBookingToJob = (booking) => {
  const dateObj = booking.booking_date
    ? new Date(booking.booking_date)
    : new Date();
  const day = String(dateObj.getDate()).padStart(2, "0");
  const month = dateObj.toLocaleString("en-US", { month: "short" });

  let status = "pending";
  if (booking.status === "accepted") status = "confirmed";
  else if (booking.status === "completed") status = "completed";
  else if (booking.status === "cancelled") status = "cancelled";

  const lowerCat = (booking.service_category || "").toLowerCase();
  let iconType = "plumbing";
  if (lowerCat.includes("electr")) iconType = "electrical";
  else if (lowerCat.includes("paint")) iconType = "painting";

  return {
    id: booking.id,
    technicianId: booking.technician_id,
    technicianName: booking.technician_name,
    day,
    month,
    service: booking.service_category || "General Service",
    customer: booking.homeowner_name || "Homeowner",
    customerPhone: booking.homeowner_phone || "",
    issue: booking.issue_description || "",
    location: booking.customer_address || "Sri Lanka",
    time: booking.time_slot || "09:00 AM - 11:00 AM",
    status,
    fee: Number(booking.estimated_amount || 1500),
    iconType,
  };
};

export default function TechnicianDashboard() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const sidebarRef = useRef(null);

  const rawTab = searchParams.get("tab");
  const activeTab = VALID_TABS.includes(rawTab) ? rawTab : "overview";

  const handleTabChange = (nextTab) => {
    if (nextTab === activeTab) return;
    if (nextTab === "overview") {
      setSearchParams({});
    } else {
      setSearchParams({ tab: nextTab });
    }
  };

  const handleBackNavigation = () => {
    if (window.history.length > 1 && rawTab) {
      navigate(-1);
    } else {
      handleTabChange("overview");
    }
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [techId] = useState(() => getSavedTech()?.id || null);
  const [techName, setTechName] = useState(
    () => getSavedTech()?.fullName || "TechPro",
  );
  const [techDistrict, setTechDistrict] = useState(
    () => getSavedTech()?.district || "Colombo",
  );
  const [techRate, setTechRate] = useState(() =>
    getSavedTech()?.hourlyRate ? String(getSavedTech().hourlyRate) : "1500",
  );
  const [techSkills, setTechSkills] = useState(() => {
    const saved = getSavedTech();
    return Array.isArray(saved?.skills) && saved.skills.length > 0
      ? saved.skills
      : [
          "Plumbing & Pipe Fitting",
          "Electrical Wiring & Repairs",
          "House Painting & Finishing",
        ];
  });
  const [newSkillInput, setNewSkillInput] = useState("");
  const [isAvailableOnline, setIsAvailableOnline] = useState(true);
  const [workingDays, setWorkingDays] = useState([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ]);

  const [jobs, setJobs] = useState([]);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  useEffect(() => {
    const loadTechnicianJobs = async () => {
      let query = supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

      if (techId) {
        query = query.eq("technician_id", techId);
      }

      const { data, error } = await query;
      if (!error && data) {
        setJobs(data.map(formatBookingToJob));
      }
    };

    loadTechnicianJobs();

    const bookingChannel = supabase
      .channel("technician-live-bookings")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "bookings" },
        (payload) => {
          const newBooking = payload.new;
          if (techId && newBooking.technician_id !== techId) {
            return;
          }
          const mappedJob = formatBookingToJob(newBooking);
          setJobs((prev) => {
            if (prev.some((j) => j.id === mappedJob.id)) return prev;
            return [mappedJob, ...prev];
          });
          setNotifications((prev) => [
            {
              id: Date.now(),
              title: "New Booking Request!",
              message: `${mappedJob.customer} booked ${mappedJob.service} (${mappedJob.time}).`,
              time: "Just now",
              unread: true,
              targetTab: "jobs",
            },
            ...prev,
          ]);
        },
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "bookings" },
        (payload) => {
          const updatedJob = formatBookingToJob(payload.new);
          setJobs((prev) =>
            prev.map((j) => (j.id === updatedJob.id ? updatedJob : j)),
          );
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(bookingChannel);
    };
  }, [techId]);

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

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore error
    }
    localStorage.removeItem("qb_registered_tech");
    try {
      const savedUserRaw = localStorage.getItem("qb_current_user");
      const savedUser = savedUserRaw ? JSON.parse(savedUserRaw) : null;
      if (!savedUser || savedUser.role === "technician") {
        localStorage.removeItem("qb_current_user");
      }
    } catch {
      localStorage.removeItem("qb_current_user");
    }
    navigate("/");
  };

  const handleSidebarIconClick = (tab) => {
    if (sidebarOpen && activeTab === tab) {
      setSidebarOpen(false);
      return;
    }
    setSidebarOpen(true);
    handleTabChange(tab);
  };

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

  const handleUpdateJobStatus = async (jobId, dbStatus, uiStatus) => {
    const { error } = await supabase
      .from("bookings")
      .update({ status: dbStatus })
      .eq("id", jobId);

    if (error) {
      alert("Failed to update job status: " + error.message);
      return;
    }

    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, status: uiStatus } : job,
      ),
    );
  };

  const handleToggleAvailability = async () => {
    const nextState = !isAvailableOnline;
    setIsAvailableOnline(nextState);
    if (techId) {
      await supabase
        .from("technician_profiles")
        .update({ is_available: nextState })
        .eq("id", techId);
    }
  };

  const toggleWorkingDay = (day) => {
    setWorkingDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    const trimmed = newSkillInput.trim();
    if (!trimmed || techSkills.includes(trimmed) || techSkills.length >= 5) return;
    setTechSkills((prev) => [...prev, trimmed]);
    setNewSkillInput("");
  };

  const handleRemoveSkill = (skillToRemove) => {
    setTechSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  const pendingJobsCount = jobs.filter((j) => j.status === "pending").length;
  const completedJobs = jobs.filter((j) => j.status === "completed");
  const totalEarnings = completedJobs.reduce((sum, j) => sum + j.fee, 0);

  const renderJobIcon = (type) => {
    if (type === "electrical")
      return <Zap size={18} className="tech-job-icon amber" />;
    if (type === "painting")
      return <Wrench size={18} className="tech-job-icon indigo" />;
    return <Wrench size={18} className="tech-job-icon blue" />;
  };

  const renderStatusPill = (status) => {
    if (status === "confirmed") {
      return (
        <span className="activity-pill pill-completed">
          {t("techStatusConfirmed") || "Confirmed"}
        </span>
      );
    }
    if (status === "completed") {
      return (
        <span className="activity-pill pill-completed">
          {t("dashStatusCompleted") || "Completed"}
        </span>
      );
    }
    if (status === "cancelled") {
      return (
        <span
          className="activity-pill pill-pending"
          style={{ background: "#fee2e2", color: "#b91c1c" }}
        >
          Cancelled
        </span>
      );
    }
    return (
      <span className="activity-pill pill-pending">
        {t("dashStatusPending") || "Pending"}
      </span>
    );
  };

  return (
    <div className="dashboard-page">
      <DashboardNavbar
        onTabChange={handleTabChange}
        onLogout={handleLogout}
        userName={techName}
        roleBadgeText={t("techVerifiedBadge") || "Verified Technician ✓"}
        showSearch={false}
        showNotifications={true}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onNotificationClick={handleNotificationClick}
      />

      <div
        className={`dashboard-shell ${sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"}`}
      >
        <aside
          ref={sidebarRef}
          className="dashboard-sidebar"
          aria-label="Technician Sidebar Navigation"
        >
          <div className="sidebar-top-group">
            <nav className="sidebar-nav-list">
              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "overview" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("overview")}
                title={t("techSideDashboard") || "Dashboard"}
              >
                <LayoutGrid size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">
                  {t("techSideDashboard") || "Dashboard"}
                </span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "jobs" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("jobs")}
                title={t("techSideMyJobs") || "My Jobs"}
              >
                <span className="sidebar-icon-badge-wrap">
                  <Briefcase size={20} className="sidebar-item-icon" />
                  {!sidebarOpen && pendingJobsCount > 0 && (
                    <span className="sidebar-mini-dot">{pendingJobsCount}</span>
                  )}
                </span>
                <span className="sidebar-item-label">
                  {t("techSideMyJobs") || "My Jobs"}
                </span>
                {pendingJobsCount > 0 && (
                  <span className="sidebar-badge">{pendingJobsCount}</span>
                )}
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "availability" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("availability")}
                title={t("techSideAvailability") || "Availability"}
              >
                <Calendar size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">
                  {t("techSideAvailability") || "Availability"}
                </span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "earnings" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("earnings")}
                title={t("techSideEarnings") || "Earnings"}
              >
                <Wallet size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">
                  {t("techSideEarnings") || "Earnings"}
                </span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "reviews" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("reviews")}
                title={t("techSideReviews") || "Reviews"}
              >
                <Star size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">
                  {t("techSideReviews") || "Reviews"}
                </span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === "support" ? "active" : ""}`}
                onClick={() => handleSidebarIconClick("support")}
                title={t("techSideSupport") || "Support"}
              >
                <Headphones size={20} className="sidebar-item-icon" />
                <span className="sidebar-item-label">
                  {t("techSideSupport") || "Support"}
                </span>
              </button>
            </nav>
          </div>

          <div className="sidebar-help-card">
            <div className="sidebar-house-illustration">
              <ShieldCheck size={32} strokeWidth={1.85} />
            </div>
            <h4>{t("techSidePromoTitle") || "Ready for Jobs?"}</h4>
            <p>
              {t("techSidePromoDesc") ||
                "Keep your schedule updated to receive instant bookings."}
            </p>
            <button
              type="button"
              className="sidebar-cta-btn"
              onClick={() => {
                setSidebarOpen(false);
                handleTabChange("availability");
              }}
            >
              {t("techUpdateAvailability") || "Update Availability"}{" "}
              <ArrowRight size={15} />
            </button>
          </div>
        </aside>

        <main className="dashboard-main-workspace">
          <div className="dashboard-container">
            {activeTab === "overview" && (
              <>
                <section
                  className="dashboard-hero-banner tech-hero-banner-custom"
                  style={{
                    backgroundImage: `url("/technician-welcome-banner.png")`,
                  }}
                >
                  <div
                    className="dashboard-hero-overlay tech-hero-overlay-custom"
                    aria-hidden="true"
                  />

                  <div className="dashboard-hero-left dashboard-hero-left-shifted">
                    <h1 className="welcome-title">
                      {t("dashHello")}, <span className="tech-welcome-highlight">{techName}!</span>
                    </h1>
                    <p className="welcome-subtitle">
                      {t("techHeroSub") ||
                        "Manage your jobs, track your earnings, and grow your business with QuickBaas.lk."}
                    </p>

                    <div className="account-status-pill">
                      <CheckCircle size={16} />
                      <span>
                        {t("techVerifiedStatus") ||
                          "You are Verified Technician ✓"}
                      </span>
                    </div>
                  </div>
                </section>

                <section className="dashboard-kpi-grid">
                  <button
                    type="button"
                    className="kpi-card kpi-card-clickable"
                    onClick={() => handleTabChange("jobs")}
                  >
                    <div className="kpi-icon-box kpi-blue-box">
                      <Briefcase size={22} />
                    </div>
                    <div className="kpi-text">
                      <span className="kpi-label">
                        {t("techKpiTotalJobs") || "Total Jobs"}
                      </span>
                      <div className="tech-kpi-val-row">
                        <strong className="kpi-value">{jobs.length}</strong>
                      </div>
                    </div>
                    <ArrowRight size={18} className="kpi-arrow" />
                  </button>

                  <button
                    type="button"
                    className="kpi-card kpi-card-clickable"
                    onClick={() => handleTabChange("jobs")}
                  >
                    <div className="kpi-icon-box kpi-green-box">
                      <CheckCircle2 size={22} />
                    </div>
                    <div className="kpi-text">
                      <span className="kpi-label">
                        {t("techKpiCompletedJobs") || "Completed Jobs"}
                      </span>
                      <div className="tech-kpi-val-row">
                        <strong className="kpi-value">
                          {completedJobs.length}
                        </strong>
                      </div>
                    </div>
                    <ArrowRight size={18} className="kpi-arrow" />
                  </button>

                  <button
                    type="button"
                    className="kpi-card kpi-card-clickable tech-kpi-earnings-card"
                    onClick={() => handleTabChange("earnings")}
                  >
                    <div className="kpi-icon-box kpi-green-box">
                      <Wallet size={22} />
                    </div>
                    <div className="kpi-text">
                      <span className="kpi-label">
                        {t("techKpiTotalEarnings") || "Total Earnings"}
                      </span>
                      <div className="tech-kpi-val-row">
                        <strong className="kpi-subvalue">
                          LKR {totalEarnings.toLocaleString()}
                        </strong>
                      </div>
                    </div>
                    <ArrowRight size={18} className="kpi-arrow" />
                  </button>

                  <button
                    type="button"
                    className="kpi-card kpi-card-clickable tech-kpi-rating-card"
                    onClick={() => handleTabChange("reviews")}
                  >
                    <div className="kpi-icon-box tech-purple-box">
                      <Star size={22} />
                    </div>
                    <div className="kpi-text">
                      <span className="kpi-label">
                        {t("techKpiRating") || "Rating"}
                      </span>
                      <div className="tech-kpi-val-row">
                        <strong className="kpi-value">
                          {completedJobs.length > 0 ? "5.0 ★" : "New"}
                        </strong>
                      </div>
                    </div>
                    <ArrowRight size={18} className="kpi-arrow" />
                  </button>
                </section>

                <section className="recent-activity-card tech-upcoming-card">
                  <div className="recent-activity-header">
                    <div className="recent-activity-title">
                      <Calendar size={19} className="recent-clock-icon" />
                      <h3>{t("techUpcomingJobs") || "Upcoming Jobs"}</h3>
                    </div>
                    <button
                      type="button"
                      className="view-all-services-btn"
                      onClick={() => handleTabChange("jobs")}
                    >
                      {t("dashViewAll") || "View All"} <ArrowRight size={15} />
                    </button>
                  </div>

                  {jobs.length === 0 ? (
                    <p style={{ color: "#64748b", fontSize: "0.9rem" }}>
                      No bookings received yet. When a homeowner books you on the map, it will appear here live!
                    </p>
                  ) : (
                    <div className="tech-upcoming-list">
                      {jobs.slice(0, 5).map((job) => (
                        <div
                          key={job.id}
                          className="tech-upcoming-row"
                          onClick={() => handleTabChange("jobs")}
                        >
                          <div className="tech-job-left">
                            <div className="tech-date-badge">
                              <strong>{job.day}</strong>
                              <span>{job.month}</span>
                            </div>

                            <div className="tech-job-service-info">
                              <div className="tech-job-title-line">
                                {renderJobIcon(job.iconType)}
                                <h4>
                                  {job.service} — {job.customer}
                                </h4>
                              </div>
                              <p className="tech-job-loc">
                                <MapPin size={13} /> {job.location}
                              </p>
                            </div>
                          </div>

                          <div className="tech-job-time">
                            <Clock size={15} />
                            <span>{job.time}</span>
                          </div>

                          <div className="tech-job-right">
                            {renderStatusPill(job.status)}
                            <ChevronRight size={17} className="kpi-arrow" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="dashboard-bottom-grid tech-bottom-row">
                  <div
                    className="tech-grow-banner tech-grow-banner-custom"
                    style={{
                      backgroundImage: `url("/technician-tips.png")`,
                    }}
                  >
                    <div className="tech-grow-overlay" aria-hidden="true" />

                    <div className="tech-grow-left">
                      <div className="tech-grow-text">
                        <h3>
                          {t("techGrowTitle") || "Grow Your Business"}
                        </h3>
                        <p>
                          {t("techGrowDesc") ||
                            "Get more bookings and increase your earnings with QuickBaas.lk."}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="contact-support-btn tech-grow-cta-btn"
                      onClick={() => handleTabChange("support")}
                    >
                      {t("techViewTips") || "View Tips"} <ArrowRight size={15} />
                    </button>
                  </div>

                  <div className="recent-activity-card tech-quick-actions-card">
                    <div className="recent-activity-header" style={{ marginBottom: "0.85rem" }}>
                      <div className="recent-activity-title">
                        <Zap size={18} className="recent-clock-icon" />
                        <h3>{t("techQuickActions") || "Quick Actions"}</h3>
                      </div>
                    </div>

                    <div className="tech-quick-actions-grid">
                      <button
                        type="button"
                        className="tech-quick-action-btn"
                        onClick={() => handleTabChange("availability")}
                      >
                        <Calendar size={20} className="tech-qa-icon" />
                        <span>
                          {t("techUpdateAvailability") || "Update Availability"}
                        </span>
                      </button>

                      <button
                        type="button"
                        className="tech-quick-action-btn"
                        onClick={() => handleTabChange("profile")}
                      >
                        <Wrench size={20} className="tech-qa-icon" />
                        <span>{t("techManageSkills") || "Manage Skills"}</span>
                      </button>

                      <button
                        type="button"
                        className="tech-quick-action-btn"
                        onClick={() => handleTabChange("profile")}
                      >
                        <User size={20} className="tech-qa-icon" />
                        <span>{t("techViewProfile") || "View Profile"}</span>
                      </button>
                    </div>
                  </div>
                </section>
              </>
            )}

            {activeTab === "jobs" && (
              <div className="recent-activity-card">
                <div className="recent-activity-header">
                  <div className="recent-activity-title">
                    <Briefcase size={20} className="recent-clock-icon" />
                    <h3>{t("techSideMyJobs") || "My Jobs"}</h3>
                  </div>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> {t("profBackBtn") || "Back"}
                  </button>
                </div>

                {jobs.length === 0 ? (
                  <p style={{ color: "#64748b", fontSize: "0.9rem" }}>
                    No bookings available yet.
                  </p>
                ) : (
                  <div className="tech-upcoming-list">
                    {jobs.map((job) => (
                      <div key={job.id} className="tech-upcoming-row">
                        <div className="tech-job-left">
                          <div className="tech-date-badge">
                            <strong>{job.day}</strong>
                            <span>{job.month}</span>
                          </div>
                          <div className="tech-job-service-info">
                            <h4>
                              {job.service} — {job.customer}
                            </h4>
                            {job.customerPhone && (
                              <p
                                style={{
                                  margin: "0.2rem 0",
                                  fontSize: "0.84rem",
                                  color: "#0f172a",
                                  fontWeight: 500,
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "0.35rem",
                                }}
                              >
                                <Phone size={13} color="#1d4ed8" />
                                <a
                                  href={`tel:${job.customerPhone.replace(/\s+/g, "")}`}
                                  style={{ color: "#1d4ed8", textDecoration: "none" }}
                                >
                                  {job.customerPhone}
                                </a>
                              </p>
                            )}
                            {job.issue && (
                              <p style={{ margin: "0.15rem 0", fontSize: "0.84rem", color: "#334155" }}>
                                Issue: {job.issue}
                              </p>
                            )}
                            <p className="tech-job-loc">
                              <MapPin size={13} /> {job.location} • {job.time} •{" "}
                              <strong>LKR {job.fee.toLocaleString()}</strong>
                            </p>
                          </div>
                        </div>

                        <div className="tech-job-right" style={{ gap: "0.5rem" }}>
                          {job.status === "pending" && (
                            <>
                              <button
                                type="button"
                                className="book-now-btn"
                                onClick={() =>
                                  handleUpdateJobStatus(
                                    job.id,
                                    "accepted",
                                    "confirmed",
                                  )
                                }
                              >
                                {t("techAcceptJobBtn") || "Confirm"}
                              </button>
                              <button
                                type="button"
                                className="logout-btn"
                                style={{ color: "#b91c1c", borderColor: "#fecaca" }}
                                onClick={() =>
                                  handleUpdateJobStatus(
                                    job.id,
                                    "cancelled",
                                    "cancelled",
                                  )
                                }
                              >
                                Cancel
                              </button>
                            </>
                          )}

                          {job.status === "confirmed" && (
                            <>
                              <button
                                type="button"
                                className="book-now-btn"
                                onClick={() =>
                                  handleUpdateJobStatus(
                                    job.id,
                                    "completed",
                                    "completed",
                                  )
                                }
                              >
                                Mark Completed
                              </button>
                              <button
                                type="button"
                                className="logout-btn"
                                style={{ color: "#b91c1c", borderColor: "#fecaca" }}
                                onClick={() =>
                                  handleUpdateJobStatus(
                                    job.id,
                                    "cancelled",
                                    "cancelled",
                                  )
                                }
                              >
                                Cancel
                              </button>
                            </>
                          )}

                          {(job.status === "completed" ||
                            job.status === "cancelled") &&
                            renderStatusPill(job.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "availability" && (
              <div className="recent-activity-card">
                <div className="recent-activity-header">
                  <div className="recent-activity-title">
                    <Calendar size={20} className="recent-clock-icon" />
                    <h3>
                      {t("techUpdateAvailability") || "Update Availability"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> {t("profBackBtn") || "Back"}
                  </button>
                </div>

                <div className="tech-avail-status-bar">
                  <div>
                    <strong>
                      {t("techOnlineStatusLabel") || "Live Booking Status"}
                    </strong>
                    <p style={{ margin: "0.2rem 0 0", fontSize: "0.84rem", color: "#475569" }}>
                      {isAvailableOnline
                        ? "You are currently visible to homeowners on the QuickBaas radar."
                        : "You are paused from receiving new requests."}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="contact-support-btn"
                    onClick={handleToggleAvailability}
                  >
                    {isAvailableOnline ? "Active (Online) ✓" : "Offline (Paused)"}
                  </button>
                </div>

                <div className="tech-days-grid">
                  {[
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ].map((day) => {
                    const active = workingDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        className={`tech-day-pill ${active ? "active" : ""}`}
                        onClick={() => toggleWorkingDay(day)}
                      >
                        {day} {active ? "✓" : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "earnings" && (
              <div className="recent-activity-card">
                <div className="recent-activity-header">
                  <div className="recent-activity-title">
                    <Wallet size={20} className="recent-clock-icon" />
                    <h3>{t("techSideEarnings") || "Earnings"}</h3>
                  </div>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> {t("profBackBtn") || "Back"}
                  </button>
                </div>

                <div className="tech-earnings-summary">
                  <div className="tech-earn-box">
                    <span>{t("techKpiTotalEarnings") || "Total Earnings"}</span>
                    <strong>LKR {totalEarnings.toLocaleString()}</strong>
                  </div>
                  <div className="tech-earn-box">
                    <span>{t("techKpiCompletedJobs") || "Completed Jobs"}</span>
                    <strong>{completedJobs.length} Jobs</strong>
                  </div>
                  <div className="tech-earn-box">
                    <span>{t("techHourlyRateLabel") || "Base Hourly Rate (LKR)"}</span>
                    <strong>LKR {Number(techRate).toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="recent-activity-card">
                <div className="recent-activity-header">
                  <div className="recent-activity-title">
                    <Star size={20} className="recent-clock-icon" />
                    <h3>
                      {t("techSideReviews") || "Reviews"}{" "}
                      {completedJobs.length > 0 ? "(5.0 ★)" : "(No reviews yet)"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> {t("profBackBtn") || "Back"}
                  </button>
                </div>

                {completedJobs.length === 0 ? (
                  <p style={{ color: "#64748b", fontSize: "0.9rem" }}>
                    No customer reviews yet. Complete your first job to start receiving ratings and reviews!
                  </p>
                ) : (
                  <div className="tech-upcoming-list">
                    {completedJobs.map((job) => (
                      <div key={job.id} className="tech-upcoming-row">
                        <div>
                          <h4>{job.customer} • 5.0 ★</h4>
                          <p style={{ margin: "0.25rem 0 0", fontSize: "0.86rem", color: "#475569" }}>
                            Completed {job.service} on {job.day} {job.month}.
                          </p>
                        </div>
                        <span className="activity-pill pill-completed">Verified Job</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "support" && (
              <div className="recent-activity-card">
                <div className="recent-activity-header">
                  <div className="recent-activity-title">
                    <Headphones size={20} className="recent-clock-icon" />
                    <h3>
                      {t("techSideSupport") || "Technician Support & Growth Tips"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> {t("profBackBtn") || "Back"}
                  </button>
                </div>

                <p style={{ fontSize: "0.92rem", color: "#334155", lineHeight: 1.6 }}>
                  Need assistance with payouts, NIC verification, or customer bookings? Our
                  Sri Lanka support team is available in Sinhala, Tamil, and English.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "1rem" }}>
                  <span className="account-status-pill">
                    <Phone size={15} /> Hotline: +94 11 234 5678
                  </span>
                  <span className="account-status-pill">
                    <Mail size={15} /> support@quickbaas.lk
                  </span>
                </div>
              </div>
            )}

            {(activeTab === "profile" || activeTab === "settings") && (
              <div className="recent-activity-card">
                <div className="recent-activity-header">
                  <div className="recent-activity-title">
                    <TrendingUp size={20} className="recent-clock-icon" />
                    <h3>
                      {activeTab === "profile"
                        ? t("dashProfile")
                        : t("dashSettings")}
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> {t("profBackBtn") || "Back"}
                  </button>
                </div>

                <div className="modal-field" style={{ maxWidth: "480px", marginBottom: "1rem" }}>
                  <label>{t("profDisplayNameLabel") || "Display Name"}</label>
                  <input
                    type="text"
                    value={techName}
                    onChange={(e) => setTechName(e.target.value)}
                  />
                </div>

                <div className="modal-field" style={{ maxWidth: "480px", marginBottom: "1rem" }}>
                  <label>{t("techDistrictLabel") || "Primary Service District"}</label>
                  <input
                    type="text"
                    value={techDistrict}
                    onChange={(e) => setTechDistrict(e.target.value)}
                  />
                </div>

                <div className="modal-field" style={{ maxWidth: "480px", marginBottom: "1rem" }}>
                  <label>{t("techHourlyRateLabel") || "Base Hourly Rate (LKR)"}</label>
                  <input
                    type="number"
                    value={techRate}
                    onChange={(e) => setTechRate(e.target.value)}
                  />
                </div>

                <div style={{ marginTop: "0.75rem", maxWidth: "480px" }}>
                  <strong style={{ fontSize: "0.86rem", color: "#334155" }}>
                    Active Skills ({techSkills.length}/5):
                  </strong>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem" }}>
                    {techSkills.map((skill) => (
                      <span
                        key={skill}
                        className="account-status-pill"
                        style={{ cursor: "pointer" }}
                        onClick={() => handleRemoveSkill(skill)}
                        title="Click to remove"
                      >
                        {skill} ×
                      </span>
                    ))}
                  </div>

                  {techSkills.length < 5 && (
                    <form
                      onSubmit={handleAddSkill}
                      style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}
                    >
                      <input
                        type="text"
                        placeholder="Add a new skill..."
                        value={newSkillInput}
                        onChange={(e) => setNewSkillInput(e.target.value)}
                        style={{
                          flex: 1,
                          padding: "0.5rem 0.75rem",
                          borderRadius: "0.5rem",
                          border: "1px solid #cbd5e1",
                          fontFamily: "inherit",
                        }}
                      />
                      <button type="submit" className="book-now-btn">
                        Add
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}