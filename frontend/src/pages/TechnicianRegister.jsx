import { useState, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Phone,
  Mail,
  Calendar,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Home,
  Banknote,
  FileText,
  Upload,
  Check,
  Search,
  X,
  CheckCircle2,
} from "lucide-react";
import TopUtilityBar from "../components/TopUtilityBar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { supabase } from "../services/supabaseClient";
import "../styles/TechnicianRegister.css";

const TECHNICIAN_SKILLS = [
  "Plumbing & Pipe Fitting",
  "Electrical Wiring & Repairs",
  "AC Installation & Servicing",
  "Carpentry & Woodwork",
  "House Painting & Finishing",
  "Masonry & Tiling",
  "Roofing & Waterproofing",
  "CCTV & Security Systems",
  "Solar Panel Installation",
  "Welding & Metal Fabrication",
  "Aluminum Doors & Windows",
  "Ceiling & Gypsum Partition",
  "Refrigerator & Freezer Repair",
  "Washing Machine Repair",
  "TV & Home Audio Repair",
  "Water Pump & Motor Repair",
  "Generator Servicing",
  "Geyser & Water Heater Repair",
  "Drainage & Septic Cleaning",
  "Glass & Glazing Works",
  "Locksmith & Key Services",
  "Curtain & Blind Installation",
  "Landscaping & Garden Care",
  "Tree Cutting & Pruning",
  "Pest Control Services",
  "Deep House Cleaning",
  "Sofa & Mattress Shampooing",
  "Network & Wi-Fi Cabling",
  "Smart Home Automation",
  "General Handyman Services",
];

const SRI_LANKA_DISTRICTS = [
  "Ampara",
  "Anuradhapura",
  "Badulla",
  "Batticaloa",
  "Colombo",
  "Galle",
  "Gampaha",
  "Hambantota",
  "Jaffna",
  "Kalutara",
  "Kandy",
  "Kegalle",
  "Kilinochchi",
  "Kurunegala",
  "Mannar",
  "Matale",
  "Matara",
  "Monaragala",
  "Mullaitivu",
  "Nuwara Eliya",
  "Polonnaruwa",
  "Puttalam",
  "Ratnapura",
  "Trincomalee",
  "Vavuniya",
];

export default function TechnicianRegister() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Step 1: Basic Information
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Step 2: Skills & Services
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [skillQuery, setSkillQuery] = useState("");
  const [district, setDistrict] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [serviceAddress, setServiceAddress] = useState("");
  const [workDescription, setWorkDescription] = useState("");

  // Step 3: Documents (NIC Front & Back)
  const [nicFrontFile, setNicFrontFile] = useState(null);
  const [nicFrontPreview, setNicFrontPreview] = useState("");
  const [nicBackFile, setNicBackFile] = useState(null);
  const [nicBackPreview, setNicBackPreview] = useState("");

  // Maximum selectable DOB (Must be at least 18 years old)
  const maxDobDate = useMemo(() => {
    const maxYear = new Date().getFullYear() - 18;
    return `${maxYear}-12-31`;
  }, []);

  const calculateAge = (dobString) => {
    const dob = new Date(dobString);
    if (Number.isNaN(dob.getTime())) return -1;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age -= 1;
    }
    return age;
  };

  const filteredSkills = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    if (!q) return TECHNICIAN_SKILLS;
    return TECHNICIAN_SKILLS.filter((skill) => skill.toLowerCase().includes(q));
  }, [skillQuery]);

  const toggleSkill = (skill) => {
    setErrorMsg("");
    if (selectedSkills.includes(skill)) {
      setSelectedSkills((prev) => prev.filter((item) => item !== skill));
      return;
    }
    if (selectedSkills.length >= 5) {
      setErrorMsg(
        t("techErrorMaxSkills") ||
          "You can select a maximum of 5 primary skills.",
      );
      return;
    }
    setSelectedSkills((prev) => [...prev, skill]);
  };

  const handleFileChange = (e, side) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMsg(
        t("techErrorInvalidImage") ||
          "Please upload a valid image file (JPG, PNG, or WebP).",
      );
      return;
    }

    setErrorMsg("");
    const previewUrl = URL.createObjectURL(file);

    if (side === "front") {
      setNicFrontFile(file);
      setNicFrontPreview(previewUrl);
    } else {
      setNicBackFile(file);
      setNicBackPreview(previewUrl);
    }
  };

  const handleNextStep1 = (e) => {
    e.preventDefault();

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !phoneNumber.trim() ||
      !dateOfBirth ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setErrorMsg(
        t("signupErrorRequired") || "Please fill in all required fields.",
      );
      return;
    }

    if (phoneNumber.replace(/\D/g, "").length < 9) {
      setErrorMsg(
        t("techErrorPhone") || "Please enter a valid Sri Lankan phone number.",
      );
      return;
    }

    const age = calculateAge(dateOfBirth);
    if (age < 18 || age > 90) {
      setErrorMsg(
        t("techErrorDobAge") ||
          "You must be at least 18 years old to register as a technician.",
      );
      return;
    }

    if (password.length < 8) {
      setErrorMsg(
        t("signupErrorLength") || "Password must be at least 8 characters.",
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg(t("signupErrorMismatch") || "Passwords do not match.");
      return;
    }

    setErrorMsg("");
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextStep2 = (e) => {
    e.preventDefault();

    if (selectedSkills.length === 0) {
      setErrorMsg(
        t("techErrorSelectSkill") ||
          "Please select at least 1 primary skill (up to 5).",
      );
      return;
    }

    if (!district) {
      setErrorMsg(
        t("techErrorDistrict") ||
          "Please select your primary service district.",
      );
      return;
    }

    if (!hourlyRate || Number(hourlyRate) <= 0) {
      setErrorMsg(
        t("techErrorRate") || "Please enter a valid base hourly rate in LKR.",
      );
      return;
    }

    if (!serviceAddress.trim() || serviceAddress.trim().length < 8) {
      setErrorMsg(
        t("techErrorAddress") ||
          "Please enter your exact service base address (at least 8 characters).",
      );
      return;
    }

    if (!workDescription.trim() || workDescription.trim().length < 15) {
      setErrorMsg(
        t("techErrorDesc") ||
          "Please enter a brief description about your work (at least 15 characters).",
      );
      return;
    }

    setErrorMsg("");
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");

    if (!nicFrontFile || !nicBackFile) {
      setErrorMsg(
        t("techErrorNic") ||
          "Please upload clear images of both the front and back sides of your NIC.",
      );
      return;
    }

    setErrorMsg("");
    setSubmitting(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: {
          role: "technician",
          full_name: `${firstName.trim()} ${lastName.trim()}`,
          phone: phoneNumber.trim(),
          date_of_birth: dateOfBirth,
          district,
          hourly_rate: hourlyRate,
          service_address: serviceAddress.trim(),
          work_description: workDescription.trim(),
          skills: selectedSkills,
        },
      },
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    if (data.user && data.user.identities?.length === 0) {
      setErrorMsg("This email is already registered. Please log in instead.");
      return;
    }

    if (data.session) {
      navigate("/technician-dashboard");
    } else {
      setSuccessMsg(
        "Account created! Check your email to confirm your account, then log in.",
      );
      setTimeout(() => navigate("/login"), 4000);
    }
  };

  return (
    <div className="tech-reg-page-wrapper">
      <TopUtilityBar />

      <main className="tech-reg-main">
        {/* Top-Left Floating Brand Logo */}
        <Link
          to="/"
          className="tech-reg-floating-logo-link"
          title="Back to Home"
        >
          <img
            src="/main.png"
            alt="QuickBaas.lk"
            className="tech-reg-floating-logo"
          />
        </Link>

        {/* Full-Bleed Background Image + Left Readability Blend */}
        <section className="tech-reg-bg-layer" aria-hidden="true">
          <img
            src="/technician-register-bg.png"
            alt=""
            className="tech-reg-bg-image"
          />
          <div className="tech-reg-bg-overlay" />
        </section>

        {/* Left-Aligned Boxless Registration Form */}
        <section className="tech-reg-form-side">
          <div className="tech-reg-form-box">
            {/* Mobile-only Brand Logo */}
            <div className="tech-reg-mobile-brand">
              <Link to="/">
                <img
                  src="/main.png"
                  alt="QuickBaas.lk"
                  className="tech-reg-mobile-logo"
                />
              </Link>
            </div>

            {/* Header */}
            <div className="tech-reg-heading-block">
              <div className="tech-reg-title-row">
                <img
                  src="/technician-avatar.png"
                  alt="Technician Registration"
                  className="tech-reg-avatar-img"
                />
                <div>
                  <h1>{t("techRegTitle") || "Technician Registration"}</h1>
                  <p>
                    {t("techRegSubtitle") ||
                      "Join QuickBaas.lk and grow your business with more opportunities."}
                  </p>
                </div>
              </div>
            </div>

            {/* 3-Step Progress Indicator */}
            <div
              className="tech-reg-stepper"
              aria-label="Registration Progress"
            >
              <div
                className={`tech-reg-step-item ${
                  currentStep === 1
                    ? "active"
                    : currentStep > 1
                      ? "completed"
                      : ""
                }`}
              >
                <span className="tech-reg-step-circle">
                  {currentStep > 1 ? <Check size={15} /> : "1"}
                </span>
                <span className="tech-reg-step-label">
                  {t("techStep1") || "Basic Information"}
                </span>
              </div>

              <div
                className={`tech-reg-step-line ${currentStep > 1 ? "filled" : ""}`}
              />

              <div
                className={`tech-reg-step-item ${
                  currentStep === 2
                    ? "active"
                    : currentStep > 2
                      ? "completed"
                      : ""
                }`}
              >
                <span className="tech-reg-step-circle">
                  {currentStep > 2 ? <Check size={15} /> : "2"}
                </span>
                <span className="tech-reg-step-label">
                  {t("techStep2") || "Skills & Services"}
                </span>
              </div>

              <div
                className={`tech-reg-step-line ${currentStep > 2 ? "filled" : ""}`}
              />

              <div
                className={`tech-reg-step-item ${currentStep === 3 ? "active" : ""}`}
              >
                <span className="tech-reg-step-circle">3</span>
                <span className="tech-reg-step-label">
                  {t("techStep3") || "Documents"}
                </span>
              </div>
            </div>

            {/* Validation Alert */}
            {errorMsg && (
              <div className="tech-reg-error-alert" role="alert">
                <AlertCircle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div
                className="tech-reg-error-alert"
                role="status"
                style={{ background: "#e8f7ee", borderColor: "#2e9e5b", color: "#17663a" }}
              >
                <span>{successMsg}</span>
              </div>
            )}

            {/* ==================== STEP 1: BASIC INFORMATION ==================== */}
            {currentStep === 1 && (
              <form
                onSubmit={handleNextStep1}
                className="tech-reg-actual-form"
                noValidate
              >
                <div className="tech-reg-two-col">
                  <div className="tech-reg-field-group">
                    <label>
                      {t("signupFirstName") || "First Name"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <div className="tech-reg-pill-input">
                      <User size={18} className="tech-reg-input-icon" />
                      <input
                        type="text"
                        placeholder={
                          t("techFirstNamePlaceholder") ||
                          "Enter your first name"
                        }
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="tech-reg-field-group">
                    <label>
                      {t("signupLastName") || "Last Name"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <div className="tech-reg-pill-input">
                      <User size={18} className="tech-reg-input-icon" />
                      <input
                        type="text"
                        placeholder={
                          t("techLastNamePlaceholder") || "Enter your last name"
                        }
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tech-reg-two-col">
                  <div className="tech-reg-field-group">
                    <label>
                      {t("techPhoneLabel") || "Phone Number"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <div className="tech-reg-pill-input">
                      <Phone size={18} className="tech-reg-input-icon" />
                      <input
                        type="tel"
                        placeholder={
                          t("techPhonePlaceholder") || "07X XXX XXXX"
                        }
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="tech-reg-field-group">
                    <label>
                      {t("techDobLabel") || "Date of Birth"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <div className="tech-reg-pill-input tech-reg-date-wrap">
                      <Calendar size={18} className="tech-reg-input-icon" />
                      <input
                        type="date"
                        max={maxDobDate}
                        min="1940-01-01"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        className={`tech-reg-date-input ${!dateOfBirth ? "is-empty" : ""}`}
                      />
                    </div>
                  </div>
                </div>

                <div className="tech-reg-field-group">
                  <label>
                    {t("techEmailOptional") || "Email (Optional)"}
                  </label>
                  <div className="tech-reg-pill-input">
                    <Mail size={18} className="tech-reg-input-icon" />
                    <input
                      type="email"
                      placeholder={
                        t("techEmailPlaceholder") ||
                        "Enter your email address"
                      }
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="tech-reg-two-col">
                  <div className="tech-reg-field-group">
                    <label>
                      {t("signupPassword") || "Password"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <div className="tech-reg-pill-input">
                      <Lock size={18} className="tech-reg-input-icon" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder={
                          t("techPasswordPlaceholder") || "Create a password"
                        }
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="tech-reg-eye-toggle"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="tech-reg-field-group">
                    <label>
                      {t("signupConfirmPassword") || "Confirm Password"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <div className="tech-reg-pill-input">
                      <Lock size={18} className="tech-reg-input-icon" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder={
                          t("techConfirmPlaceholder") || "Confirm your password"
                        }
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="tech-reg-eye-toggle"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="tech-reg-actions-row">
                  <button type="submit" className="tech-reg-primary-pill-btn">
                    <span>{t("techNextStep") || "Next Step"}</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </form>
            )}

            {/* ==================== STEP 2: SKILLS & SERVICES ==================== */}
            {currentStep === 2 && (
              <form
                onSubmit={handleNextStep2}
                className="tech-reg-actual-form"
                noValidate
              >
                {/* Select Primary Skills (Up to 5 from 30 skills) */}
                <div className="tech-reg-field-group">
                  <div className="tech-reg-label-row">
                    <label>
                      {t("techSelectSkillsLabel") ||
                        "Select Primary Skills (Choose up to 5)"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <span className="tech-reg-count-pill">
                      {selectedSkills.length} / 5
                    </span>
                  </div>

                  {/* Selected Skill Tags */}
                  {selectedSkills.length > 0 && (
                    <div className="tech-reg-selected-tags">
                      {selectedSkills.map((skill) => (
                        <span key={skill} className="tech-reg-selected-chip">
                          {skill}
                          <button
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            aria-label={`Remove ${skill}`}
                          >
                            <X size={13} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Search Filter for 30 Skills */}
                  <div className="tech-reg-pill-input tech-reg-skill-search">
                    <Search size={17} className="tech-reg-input-icon" />
                    <input
                      type="text"
                      placeholder={
                        t("techSearchSkills") || "Search from 30 skills..."
                      }
                      value={skillQuery}
                      onChange={(e) => setSkillQuery(e.target.value)}
                    />
                  </div>

                  {/* Scrollable 30 Skills Picker Grid */}
                  <div className="tech-reg-skills-box">
                    {filteredSkills.map((skill) => {
                      const isSelected = selectedSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          className={`tech-reg-skill-option ${isSelected ? "selected" : ""}`}
                          onClick={() => toggleSkill(skill)}
                        >
                          <span>{skill}</span>
                          {isSelected && <Check size={14} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* District & Base Hourly Rate (LKR) */}
                <div className="tech-reg-two-col">
                  <div className="tech-reg-field-group">
                    <label>
                      {t("techDistrictLabel") || "Primary Service District"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <div className="tech-reg-pill-input">
                      <MapPin size={18} className="tech-reg-input-icon" />
                      <select
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="tech-reg-select"
                      >
                        <option value="">
                          {t("techSelectDistrict") || "Select your district"}
                        </option>
                        {SRI_LANKA_DISTRICTS.map((dist) => (
                          <option key={dist} value={dist}>
                            {dist}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="tech-reg-field-group">
                    <label>
                      {t("techHourlyRateLabel") || "Base Hourly Rate (LKR)"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <div className="tech-reg-pill-input">
                      <Banknote size={18} className="tech-reg-input-icon" />
                      <input
                        type="number"
                        min="100"
                        step="50"
                        placeholder={
                          t("techHourlyRatePlaceholder") || "e.g. 1500"
                        }
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Exact Service Base Address */}
                <div className="tech-reg-field-group">
                  <label>
                    {t("techAddressLabel") || "Exact Service Base Address"}{" "}
                    <span className="req-star">*</span>
                  </label>
                  <div className="tech-reg-pill-input">
                    <Home size={18} className="tech-reg-input-icon" />
                    <input
                      type="text"
                      placeholder={
                        t("techAddressPlaceholder") ||
                        "e.g. No. 45, Galle Road, Dehiwala"
                      }
                      value={serviceAddress}
                      onChange={(e) => setServiceAddress(e.target.value)}
                    />
                  </div>
                </div>

                {/* Brief Description About Work */}
                <div className="tech-reg-field-group">
                  <label>
                    {t("techDescriptionLabel") ||
                      "Brief Description About Your Work"}{" "}
                    <span className="req-star">*</span>
                  </label>
                  <div className="tech-reg-textarea-wrap">
                    <FileText size={18} className="tech-reg-textarea-icon" />
                    <textarea
                      rows={3}
                      placeholder={
                        t("techDescriptionPlaceholder") ||
                        "Describe your experience, qualifications, and types of jobs you specialize in..."
                      }
                      value={workDescription}
                      onChange={(e) => setWorkDescription(e.target.value)}
                    />
                  </div>
                </div>

                <div className="tech-reg-actions-row split">
                  <button
                    type="button"
                    className="tech-reg-secondary-pill-btn"
                    onClick={() => {
                      setErrorMsg("");
                      setCurrentStep(1);
                    }}
                  >
                    <ArrowLeft size={18} />
                    <span>{t("techBack") || "Back"}</span>
                  </button>

                  <button type="submit" className="tech-reg-primary-pill-btn">
                    <span>{t("techNextStep") || "Next Step"}</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </form>
            )}

            {/* ==================== STEP 3: DOCUMENTS (NIC FRONT & BACK) ==================== */}
            {currentStep === 3 && (
              <form
                onSubmit={handleFinalSubmit}
                className="tech-reg-actual-form"
                noValidate
              >
                <div className="tech-reg-two-col">
                  {/* NIC Front Side Upload */}
                  <div className="tech-reg-field-group">
                    <label>
                      {t("techNicFrontLabel") || "NIC Front Side"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <label className="tech-reg-upload-card">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, "front")}
                        hidden
                      />
                      {nicFrontPreview ? (
                        <div className="tech-reg-preview-box">
                          <img src={nicFrontPreview} alt="NIC Front Preview" />
                          <span className="tech-reg-uploaded-badge">
                            <CheckCircle2 size={15} /> {nicFrontFile?.name}
                          </span>
                        </div>
                      ) : (
                        <div className="tech-reg-upload-placeholder">
                          <div className="tech-reg-upload-circle">
                            <Upload size={20} />
                          </div>
                          <span className="tech-reg-upload-title">
                            {t("techUploadFront") || "Upload Clear NIC Front"}
                          </span>
                          <span className="tech-reg-upload-hint">
                            JPG, PNG or WebP
                          </span>
                        </div>
                      )}
                    </label>
                  </div>

                  {/* NIC Back Side Upload */}
                  <div className="tech-reg-field-group">
                    <label>
                      {t("techNicBackLabel") || "NIC Back Side"}{" "}
                      <span className="req-star">*</span>
                    </label>
                    <label className="tech-reg-upload-card">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, "back")}
                        hidden
                      />
                      {nicBackPreview ? (
                        <div className="tech-reg-preview-box">
                          <img src={nicBackPreview} alt="NIC Back Preview" />
                          <span className="tech-reg-uploaded-badge">
                            <CheckCircle2 size={15} /> {nicBackFile?.name}
                          </span>
                        </div>
                      ) : (
                        <div className="tech-reg-upload-placeholder">
                          <div className="tech-reg-upload-circle">
                            <Upload size={20} />
                          </div>
                          <span className="tech-reg-upload-title">
                            {t("techUploadBack") || "Upload Clear NIC Back"}
                          </span>
                          <span className="tech-reg-upload-hint">
                            JPG, PNG or WebP
                          </span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                <div className="tech-reg-actions-row split">
                  <button
                    type="button"
                    className="tech-reg-secondary-pill-btn"
                    onClick={() => {
                      setErrorMsg("");
                      setCurrentStep(2);
                    }}
                  >
                    <ArrowLeft size={18} />
                    <span>{t("techBack") || "Back"}</span>
                  </button>

                  <button type="submit" className="tech-reg-primary-pill-btn">
                    <span>{t("techSubmitBtn") || "Submit"}</span>
                    <CheckCircle2 size={18} />
                  </button>
                </div>
              </form>
            )}

            <p className="tech-reg-login-prompt">
              {t("signupHaveAccount") || "Already have an account?"}{" "}
              <Link to="/login" className="tech-reg-login-link">
                {t("signupLoginHere") || "Login here."}
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}