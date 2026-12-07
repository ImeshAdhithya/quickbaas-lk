import { useState, useMemo, useRef, useEffect } from "react";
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
  Camera,
  RefreshCw,
} from "lucide-react";
import TopUtilityBar from "../components/TopUtilityBar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { supabase } from "../services/supabaseClient";
import { SRI_LANKA_DISTRICTS_25 } from "../data/serviceLocations";
import {
  validateSriLankanPhone,
  validateOfficialEmail,
  validateStrongPassword,
} from "../utils/validation";
import "../styles/TechnicianRegister.css";

const STORAGE_BUCKET_NAME = "technician-docs";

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

  // Step 3: Documents (NIC Front, NIC Back & Live Face Photo)
  const [nicFrontFile, setNicFrontFile] = useState(null);
  const [nicFrontPreview, setNicFrontPreview] = useState("");
  const [nicBackFile, setNicBackFile] = useState(null);
  const [nicBackPreview, setNicBackPreview] = useState("");

  // Live Face Photo Camera States
  const [facePhotoFile, setFacePhotoFile] = useState(null);
  const [facePhotoPreview, setFacePhotoPreview] = useState("");
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  useEffect(() => {
    if (isCameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [isCameraOpen]);

  const startLiveCamera = async () => {
    setErrorMsg("");
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });
      streamRef.current = mediaStream;
      setIsCameraOpen(true);
    } catch {
      setErrorMsg(
        t("techErrorCameraAccess") ||
          "Camera access denied or unavailable. Please allow camera permission to take a live face photo.",
      );
    }
  };

  const captureLivePhoto = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const canvas = document.createElement("canvas");
    canvas.width = videoEl.videoWidth || 640;
    canvas.height = videoEl.videoHeight || 480;

    const ctx = canvas.getContext("2d");
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const capturedFile = new File([blob], "live-face-photo.jpg", {
          type: "image/jpeg",
        });
        const previewUrl = URL.createObjectURL(blob);
        setFacePhotoFile(capturedFile);
        setFacePhotoPreview(previewUrl);
        stopCameraStream();
      },
      "image/jpeg",
      0.92,
    );
  };

  const uploadVerificationImage = async (file, folderName, nicTag) => {
    const rawExt = file.name?.split(".").pop()?.toLowerCase() || "jpg";
    const safeExt = rawExt.replace(/[^a-z0-9]/g, "") || "jpg";
    const uniqueId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const filePath = `${folderName}/${nicTag}-${uniqueId}.${safeExt}`;

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET_NAME)
      .upload(filePath, file, {
        contentType: file.type || "image/jpeg",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(
        `Failed to upload ${folderName}: ${uploadError.message}`,
      );
    }

    const { data: publicUrlData } = supabase.storage
      .from(STORAGE_BUCKET_NAME)
      .getPublicUrl(filePath);

    return publicUrlData?.publicUrl || null;
  };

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
      !password ||
      !confirmPassword
    ) {
      setErrorMsg(
        t("signupErrorRequired") || "Please fill in all required fields.",
      );
      return;
    }

    const phoneResult = validateSriLankanPhone(phoneNumber);
    if (!phoneResult.isValid) {
      setErrorMsg(
        t("techErrorPhone") ||
          "Please enter a valid Sri Lankan phone number (e.g., +94 7X XXX XXXX or 07X XXX XXXX).",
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

    const emailResult = validateOfficialEmail(email, { required: false });
    if (!emailResult.isValid) {
      setErrorMsg(
        t("errorInvalidEmail") ||
          "Please enter a valid email address (e.g., name@example.com).",
      );
      return;
    }

    const passwordResult = validateStrongPassword(password);
    if (!passwordResult.isValid) {
      setErrorMsg(
        t("errorWeakPassword") ||
          "Password must be at least 8 characters and include letters, numbers, and symbols (e.g., @, #, $, !).",
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg(t("signupErrorMismatch") || "Passwords do not match.");
      return;
    }

    setPhoneNumber(phoneResult.normalized);
    if (emailResult.normalized) {
      setEmail(emailResult.normalized);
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

    if (!nicFrontFile || !nicBackFile) {
      setErrorMsg(
        t("techErrorNic") ||
          "Please upload clear images of both the front and back sides of your NIC.",
      );
      return;
    }

    if (!facePhotoFile) {
      setErrorMsg(
        t("techErrorLiveFace") ||
          "Please capture a live face photo to verify your identity.",
      );
      return;
    }

    stopCameraStream();
    setSubmitting(true);
    setErrorMsg("");

    const phoneResult = validateSriLankanPhone(phoneNumber);
    const emailResult = validateOfficialEmail(email, { required: false });
    const fullName = `${firstName.trim()} ${lastName.trim()}`;
    const generatedNicTag = `NIC-${Date.now().toString().slice(-8)}`;

    // eslint-disable-next-line no-useless-assignment
    let nicFrontUrl = null;
    // eslint-disable-next-line no-useless-assignment
    let nicBackUrl = null;
    // eslint-disable-next-line no-useless-assignment
    let facePhotoUrl = null;

    try {
      const results = await Promise.all([
        uploadVerificationImage(nicFrontFile, "nic-front", generatedNicTag),
        uploadVerificationImage(nicBackFile, "nic-back", generatedNicTag),
        uploadVerificationImage(facePhotoFile, "face-photo", generatedNicTag),
      ]);
      [nicFrontUrl, nicBackUrl, facePhotoUrl] = results;
    } catch (uploadErr) {
      setSubmitting(false);
      setErrorMsg(
        uploadErr.message ||
          "Failed to upload verification images to storage bucket.",
      );
      return;
    }

    const districtObj = SRI_LANKA_DISTRICTS_25.find(
      (d) => d.name.toLowerCase() === district.toLowerCase(),
    );
    const baseLat = districtObj?.coords?.[0] ?? 6.9271;
    const baseLng = districtObj?.coords?.[1] ?? 79.8612;
    const jitterLat = Number(
      (baseLat + (Math.random() - 0.5) * 0.015).toFixed(6),
    );
    const jitterLng = Number(
      (baseLng + (Math.random() - 0.5) * 0.015).toFixed(6),
    );

    const newTechPayload = {
      full_name: fullName,
      specialty: selectedSkills.join(", "),
      nic_number: generatedNicTag,
      nic_front_url: nicFrontUrl,
      nic_back_url: nicBackUrl,
      face_photo_url: facePhotoUrl,
      base_rate: Number(hourlyRate),
      district,
      city: serviceAddress.trim(),
      phone: phoneResult.normalized || phoneNumber.trim(),
      latitude: jitterLat,
      longitude: jitterLng,
      rating: 5.0,
      verification_status: "verified",
      is_available: true,
    };

    const { data: insertedTech, error: insertError } = await supabase
      .from("technician_profiles")
      .insert([newTechPayload])
      .select()
      .single();

    setSubmitting(false);

    if (insertError) {
      setErrorMsg(
        "Failed to register technician in database: " + insertError.message,
      );
      return;
    }

    const registeredTechnician = {
      id: insertedTech?.id,
      role: "technician",
      fullName,
      phone: phoneResult.normalized || phoneNumber.trim(),
      email: emailResult.normalized,
      district,
      hourlyRate: Number(hourlyRate),
      serviceAddress: serviceAddress.trim(),
      skills: selectedSkills,
      facePhotoPreview: facePhotoUrl || facePhotoPreview,
      nicFrontUrl,
      nicBackUrl,
      facePhotoUrl,
    };

    localStorage.setItem(
      "qb_registered_tech",
      JSON.stringify(registeredTechnician),
    );

    try {
      const existingRaw = localStorage.getItem("qb_current_user");
      const existingUser = existingRaw ? JSON.parse(existingRaw) : null;
      if (!existingUser || existingUser.role !== "homeowner") {
        localStorage.setItem(
          "qb_current_user",
          JSON.stringify(registeredTechnician),
        );
      }
    } catch {
      localStorage.setItem(
        "qb_current_user",
        JSON.stringify(registeredTechnician),
      );
    }

    navigate("/technician-dashboard");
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
          onClick={stopCameraStream}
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
              <Link to="/" onClick={stopCameraStream}>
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
                          t("techPhonePlaceholder") || "+94 7X XXX XXXX"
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
                          t("techPasswordPlaceholder") ||
                          "8+ chars, letters, numbers & symbols"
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

            {/* ==================== STEP 3: DOCUMENTS (NIC + LIVE FACE PHOTO) ==================== */}
            {currentStep === 3 && (
              <form
                onSubmit={handleFinalSubmit}
                className="tech-reg-actual-form"
                noValidate
              >
                <div className="tech-reg-three-col">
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

                  {/* Live Face Photo Verification */}
                  <div className="tech-reg-field-group">
                    <label>
                      {t("techLiveFaceLabel") || "Live Face Photo"}{" "}
                      <span className="req-star">*</span>
                    </label>

                    {isCameraOpen ? (
                      <div className="tech-reg-upload-card tech-reg-camera-active">
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="tech-reg-live-video"
                        />
                        <div className="tech-reg-camera-controls">
                          <button
                            type="button"
                            className="tech-reg-capture-btn"
                            onClick={captureLivePhoto}
                          >
                            <Camera size={15} />
                            <span>{t("techCaptureBtn") || "Capture"}</span>
                          </button>
                          <button
                            type="button"
                            className="tech-reg-cancel-cam-btn"
                            onClick={stopCameraStream}
                            aria-label="Cancel Camera"
                          >
                            <X size={15} />
                          </button>
                        </div>
                      </div>
                    ) : facePhotoPreview ? (
                      <div className="tech-reg-upload-card">
                        <div className="tech-reg-preview-box">
                          <img
                            src={facePhotoPreview}
                            alt="Live Face Verification"
                            className="tech-reg-face-preview-img"
                          />
                          <div className="tech-reg-face-status-row">
                            <span className="tech-reg-uploaded-badge">
                              <CheckCircle2 size={15} />{" "}
                              {t("techFaceCaptured") || "Verified"}
                            </span>
                            <button
                              type="button"
                              className="tech-reg-retake-btn"
                              onClick={startLiveCamera}
                            >
                              <RefreshCw size={13} />
                              <span>{t("techRetakeBtn") || "Retake"}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="tech-reg-upload-card tech-reg-face-trigger-btn"
                        onClick={startLiveCamera}
                      >
                        <div className="tech-reg-upload-placeholder">
                          <div className="tech-reg-upload-circle">
                            <Camera size={20} />
                          </div>
                          <span className="tech-reg-upload-title">
                            {t("techTakeLivePhoto") || "Take Live Face Photo"}
                          </span>
                          <span className="tech-reg-upload-hint">
                            {t("techLiveCameraHint") || "Live Camera Only"}
                          </span>
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                <div className="tech-reg-actions-row split">
                  <button
                    type="button"
                    className="tech-reg-secondary-pill-btn"
                    onClick={() => {
                      stopCameraStream();
                      setErrorMsg("");
                      setCurrentStep(2);
                    }}
                  >
                    <ArrowLeft size={18} />
                    <span>{t("techBack") || "Back"}</span>
                  </button>

                  <button
                    type="submit"
                    className="tech-reg-primary-pill-btn"
                    disabled={submitting}
                  >
                    <span>
                      {submitting
                        ? "Registering..."
                        : t("techSubmitBtn") || "Submit"}
                    </span>
                    <CheckCircle2 size={18} />
                  </button>
                </div>
              </form>
            )}

            <p className="tech-reg-login-prompt">
              {t("signupHaveAccount") || "Already have an account?"}{" "}
              <Link
                to="/login"
                className="tech-reg-login-link"
                onClick={stopCameraStream}
              >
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