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

const INITIAL_JOBS = [
  {
    id: "JOB-101",
    day: "24",
    month: "Apr",
    service: "Plumbing Service",
    customer: "Nimal Jayawardena",
    location: "Colombo 03",
    time: "2:00 PM - 4:00 PM",
    status: "confirmed",
    fee: 4500,
    iconType: "plumbing",
  },
  {
    id: "JOB-102",
    day: "25",
    month: "Apr",
    service: "Electrical Repair",
    customer: "Kasun Perera",
    location: "Kandy",
    time: "9:00 AM - 11:00 AM",
    status: "pending",
    fee: 3500,
    iconType: "electrical",
  },
  {
    id: "JOB-103",
    day: "26",
    month: "Apr",
    service: "Painting Service",
    customer: "Dilani Silva",
    location: "Gampaha",
    time: "1:00 PM - 3:00 PM",
    status: "confirmed",
    fee: 6500,
    iconType: "painting",
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: "New Booking Request",
    message: "Kasun Perera requested Electrical Repair in Kandy.",
    time: "10 mins ago",
    unread: true,
    targetTab: "jobs",
  },
  {
    id: 2,
    title: "Payment Received",
    message: "LKR 4,500 credited for Plumbing Service.",
    time: "2 hours ago",
    unread: true,
    targetTab: "earnings",
  },
  {
    id: 3,
    title: "New 5★ Review",
    message: "Dilani Silva rated your service 5.0 stars!",
    time: "Yesterday",
    unread: true,
    targetTab: "reviews",
  },
];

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
  const [techName, setTechName] = useState("TechPro");
  const [techDistrict, setTechDistrict] = useState("Colombo");
  const [techRate, setTechRate] = useState("1500");
  const [techSkills, setTechSkills] = useState([
    "Plumbing & Pipe Fitting",
    "Electrical Wiring & Repairs",
    "House Painting & Finishing",
  ]);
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

  // Real login check: not logged in -> go to login page. Otherwise load profile from Supabase.
  useEffect(() => {
    const loadTechnician = async () => {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      if (!user) {
        navigate("/login");
        return;
      }
      const meta = user.user_metadata || {};
      setTechName(meta.full_name || user.email);
      if (meta.district) setTechDistrict(meta.district);
      if (meta.hourly_rate) setTechRate(String(meta.hourly_rate));
      if (Array.isArray(meta.skills) && meta.skills.length) setTechSkills(meta.skills);
    };
    loadTechnician();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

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

  const handleConfirmPendingJob = (jobId) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, status: "confirmed" } : job,
      ),
    );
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

  const renderJobIcon = (type) => {
    if (type === "electrical") return <Zap size={18} className="tech-job-icon amber" />;
    if (type === "painting") return <Wrench size={18} className="tech-job-icon indigo" />;
    return <Wrench size={18} className="tech-job-icon blue" />;
  };

  return (
    <div className="dashboard-page">
      <DashboardNavbar
        onTabChange={handleTabChange}
        userName={techName}
        onLogout={handleLogout}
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
                      {t("dashHello")}, <span>{techName}!</span>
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
                        <strong className="kpi-value">12</strong>
                        <span className="tech-kpi-trend">↑ 20%</span>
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
                        <strong className="kpi-value">10</strong>
                        <span className="tech-kpi-trend">↑ 17%</span>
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
                        <strong className="kpi-subvalue">LKR 62,500</strong>
                        <span className="tech-kpi-trend">↑ 25%</span>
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
                        <strong className="kpi-value">4.8 ★</strong>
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

                  <div className="tech-upcoming-list">
                    {jobs.map((job) => {
                      const isConfirmed = job.status === "confirmed";
                      return (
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
                                <h4>{job.service}</h4>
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
                            <span
                              className={`activity-pill ${
                                isConfirmed ? "pill-completed" : "pill-pending"
                              }`}
                            >
                              {isConfirmed
                                ? t("techStatusConfirmed") || "Confirmed"
                                : t("dashStatusPending") || "Pending"}
                            </span>
                            <ChevronRight size={17} className="kpi-arrow" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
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

                <div className="tech-upcoming-list">
                  {jobs.map((job) => {
                    const isConfirmed = job.status === "confirmed";
                    return (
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
                            <p className="tech-job-loc">
                              <MapPin size={13} /> {job.location} • {job.time} •{" "}
                              <strong>LKR {job.fee.toLocaleString()}</strong>
                            </p>
                          </div>
                        </div>

                        <div className="tech-job-right">
                          {!isConfirmed ? (
                            <button
                              type="button"
                              className="book-now-btn"
                              onClick={() => handleConfirmPendingJob(job.id)}
                            >
                              {t("techAcceptJobBtn") || "Accept Job"}
                            </button>
                          ) : (
                            <span className="activity-pill pill-completed">
                              {t("techStatusConfirmed") || "Confirmed"}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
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
                    onClick={() => setIsAvailableOnline((prev) => !prev)}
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
                    <strong>LKR 62,500</strong>
                  </div>
                  <div className="tech-earn-box">
                    <span>{t("techKpiCompletedJobs") || "Completed Jobs"}</span>
                    <strong>10 Jobs</strong>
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
                    <h3>{t("techSideReviews") || "Reviews"} (4.8 ★)</h3>
                  </div>
                  <button
                    type="button"
                    className="logout-btn"
                    onClick={handleBackNavigation}
                  >
                    <ArrowLeft size={16} /> {t("profBackBtn") || "Back"}
                  </button>
                </div>

                <div className="tech-upcoming-list">
                  <div className="tech-upcoming-row">
                    <div>
                      <h4>Dilani Silva • 5.0 ★</h4>
                      <p style={{ margin: "0.25rem 0 0", fontSize: "0.86rem", color: "#475569" }}>
                        "Very punctual, neat finishing, and fair pricing. Highly recommended!"
                      </p>
                    </div>
                    <span className="activity-pill pill-completed">Verified Job</span>
                  </div>

                  <div className="tech-upcoming-row">
                    <div>
                      <h4>Nimal Jayawardena • 4.7 ★</h4>
                      <p style={{ margin: "0.25rem 0 0", fontSize: "0.86rem", color: "#475569" }}>
                        "Fixed the kitchen pipe leak quickly and explained everything clearly."
                      </p>
                    </div>
                    <span className="activity-pill pill-completed">Verified Job</span>
                  </div>
                </div>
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