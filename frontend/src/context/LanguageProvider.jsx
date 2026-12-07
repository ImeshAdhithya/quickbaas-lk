import { useState, useEffect } from "react";
import { LanguageContext } from "./LanguageContext";

const translations = {
  en: {
    // Navbar
    navExplore: "Explore Services",
    navHowItWorks: "How it Works",
    navAbout: "About",
    navLogin: "Log in",
    navJoinTech: "Join as technician",

    // Hero Section
    heroTitleMain: "Expert technicians at your doorstep,",
    heroTitleHighlight: "on demand.",
    heroSubtitle:
      "Connect with background-checked plumbers, electricians, carpenters, and professional cleaners across Sri Lanka instantly.",
    heroBadgeVerified1: "100% Background",
    heroBadgeVerified2: "Verified",
    heroBadgePricing1: "Fixed Transparent",
    heroBadgePricing2: "Pricing",
    heroBadgeSatisfaction1: "Satisfaction",
    heroBadgeSatisfaction2: "Guaranteed",
    heroFindPros: "Find Pros",

    // Categories Section (Home)
    catSubTitle: "CATEGORIES",
    catHeading: "Explore Professional Services",
    catViewAll: "View all categories",
    catPlumberTitle: "Plumber",
    catPlumberDesc: "Leaks, pipes & fittings",
    catElectricianTitle: "Electrician",
    catElectricianDesc: "Wiring, lights & faults",
    catAcTitle: "AC Repair",
    catAcDesc: "Service & gas refilling",
    catCarpenterTitle: "Carpenter",
    catCarpenterDesc: "Furniture & doors",
    catPainterTitle: "Painter",
    catPainterDesc: "Interior & exterior",
    catMasonTitle: "Mason",
    catMasonDesc: "Tiling & construction",
    catCleaningTitle: "Cleaning",
    catCleaningDesc: "Deep home cleaning",
    catMoreTitle: "More Services",
    catMoreDesc: "CCTV, Appliances & more",

    // How It Works Section
    hiwSubTitle: "SIMPLE STEPS",
    hiwHeading: "How QuickBaas Works",
    hiwDesc:
      "Get your home repairs sorted in three simple steps without the hassle.",
    hiwLearnMore: "Learn More",
    hiwStep1Title: "Search & Book",
    hiwStep1Desc:
      "Select the service you need, choose your preferred time slot, and book your location.",
    hiwStep2Title: "Get Verified Pros",
    hiwStep2Desc:
      "We match you with the highest-rated background-checked professional nearest to your location.",
    hiwStep3Title: "Job Done & Pay",
    hiwStep3Desc:
      "Relax while the work gets done professionally. Pay securely online or cash upon completion.",

    // Features Banner
    featVerifiedTitle: "Police Verified Pros",
    featVerifiedDesc:
      "Every technician undergoes rigorous background checks and identity verification for your safety.",
    featPricingTitle: "Upfront Pricing",
    featPricingDesc:
      "No hidden charges or surprise fees. Know exact rates before you confirm any booking.",
    featSupportTitle: "Dedicated Support",
    featSupportDesc:
      "Our customer care team is available across Sinhala, Tamil, and English to assist you anytime.",

    // CTA Banner
    ctaTitle: "Ready to get started?",
    ctaDesc:
      "Connect with skilled, verified local technicians whenever your home needs care.",
    ctaJoinBtn: "Join Now",

    // Footer
    footerDesc:
      "Find and hire trusted technicians near you for all your home service needs in Sri Lanka",
    footerBecomeTech: "Become a Technician",
    footerAddService: "Add Your Service",
    footerManageProfile: "Manage Your Profile",
    footerBookingGuide: "Booking Guide",
    footerServiceGuide: "Service Guidelines",
    footerHelpSupport: "Help & Support",
    footerFaq: "FAQ",
    footerContactUs: "Contact Us",
    footerSupportCenter: "Support Center",
    footerTerms: "Terms & Conditions",
    footerAboutUs: "About Us",
    footerAboutQb: "About QuickBaas.lk",
    footerOurMission: "Our Mission",
    footerPrivacy: "Privacy Policy",
    footerCareers: "Careers",
    footerConnect: "Connect with us",
    footerSupportLabel: "Support",
    footerRights: "© 2026 QuickBaas.lk - All rights reserved",

    // Shared Validation Messages
    errorInvalidEmail:
      "Please enter a valid email address (e.g., name@example.com).",
    errorWeakPassword:
      "Password must be at least 8 characters and include letters, numbers, and symbols (e.g., @, #, $, !).",
    loginInvalidIdentifier:
      "Please enter a valid email address or Sri Lankan phone number (+94 / 07X).",

    // Login Page
    loginWelcome: "Welcome Back!",
    loginSubtitle: "Sign in to continue to your QuickBaas.lk account.",
    loginEmailLabel: "Email or Phone Number",
    loginPasswordLabel: "Password",
    loginPasswordPlaceholder: "At least 8 characters",
    loginForgot: "Forgot Password?",
    loginSubmit: "Sign In",
    loginOr: "or",
    loginGoogle: "Sign in with Google",
    loginNoAccount: "Don't have an account?",
    loginRegister: "Register",
    loginError: "Please enter your email/phone number and password.",

    // Sign Up Page
    signupTitle: "Sign Up",
    signupSubtitle: "Create your account and get started with QuickBaas.lk",
    signupFirstName: "First Name",
    signupLastName: "Last Name",
    signupEmail: "Email",
    signupPassword: "Password (8+ chars, letters, numbers & symbols)",
    signupConfirmPassword: "Confirm Password",
    signupAcceptTerms: "I accept the",
    signupTerms: "Terms of Use",
    signupPrivacy: "Privacy Policy",
    signupSubmit: "Sign Up",
    signupGoogle: "Sign up with Google",
    signupHaveAccount: "Already have an account?",
    signupLoginHere: "Login here",
    signupErrorRequired: "Please fill in all required fields.",
    signupErrorLength: "Password must be at least 8 characters.",
    signupErrorMismatch: "Passwords do not match.",
    signupErrorTerms: "Please accept the Terms of Use & Privacy Policy.",

    // Technician Registration Page
    techRegTitle: "Technician Registration",
    techRegSubtitle:
      "Join QuickBaas.lk and grow your business with more opportunities.",
    techStep1: "Basic Information",
    techStep2: "Skills & Services",
    techStep3: "Documents",
    techFirstNamePlaceholder: "Enter your first name",
    techLastNamePlaceholder: "Enter your last name",
    techPhoneLabel: "Phone Number",
    techPhonePlaceholder: "+94 7X XXX XXXX",
    techEmailOptional: "Email (Optional)",
    techEmailPlaceholder: "Enter your email address",
    techPasswordPlaceholder: "8+ chars, letters, numbers & symbols",
    techConfirmPlaceholder: "Confirm your password",
    techNextStep: "Next Step",
    techBack: "Back",
    techSubmitBtn: "Submit",
    techSelectSkillsLabel: "Select Primary Skills (Choose up to 5)",
    techSearchSkills: "Search from 30 skills...",
    techDistrictLabel: "Primary Service District",
    techSelectDistrict: "Select your district",
    techHourlyRateLabel: "Base Hourly Rate (LKR)",
    techHourlyRatePlaceholder: "e.g. 1500",
    techDescriptionLabel: "Brief Description About Your Work",
    techDescriptionPlaceholder:
      "Describe your experience, qualifications, and types of jobs you specialize in...",
    techNicFrontLabel: "NIC Front Side",
    techNicBackLabel: "NIC Back Side",
    techUploadFront: "Upload Clear NIC Front",
    techUploadBack: "Upload Clear NIC Back",
    techLiveFaceLabel: "Live Face Photo",
    techTakeLivePhoto: "Take Live Face Photo",
    techLiveCameraHint: "Live Camera Only",
    techCaptureBtn: "Capture",
    techFaceCaptured: "Verified",
    techRetakeBtn: "Retake",
    techErrorCameraAccess:
      "Camera access denied or unavailable. Please allow camera permission to take a live face photo.",
    techErrorLiveFace:
      "Please capture a live face photo to verify your identity.",
    techErrorMaxSkills: "You can select a maximum of 5 primary skills.",
    techErrorInvalidImage:
      "Please upload a valid image file (JPG, PNG, or WebP).",
    techErrorPhone:
      "Please enter a valid Sri Lankan phone number (e.g., +94 7X XXX XXXX or 07X XXX XXXX).",
    techErrorSelectSkill: "Please select at least 1 primary skill (up to 5).",
    techErrorDistrict: "Please select your primary service district.",
    techErrorRate: "Please enter a valid base hourly rate in LKR.",
    techErrorDesc:
      "Please enter a brief description about your work (at least 15 characters).",
    techErrorNic:
      "Please upload clear images of both the front and back sides of your NIC.",
    techDobLabel: "Date of Birth",
    techErrorDobAge:
      "You must be at least 18 years old to register as a technician.",
    techAddressLabel: "Exact Service Base Address",
    techAddressPlaceholder: "e.g. No. 45, Galle Road, Dehiwala",
    techErrorAddress:
      "Please enter your exact service base address (at least 8 characters).",

    // Dashboard Navbar & Sidebar
    dashSearchPlaceholder: "Search for a service...",
    dashProfile: "My Profile",
    dashAddresses: "Saved Addresses",
    dashSettings: "Account Settings",
    dashLogout: "Log out",
    dashVerifiedBadge: "Verified Homeowner ✓",
    sideServices: "Services",
    sideRequests: "My service request",
    sideMap: "Technicians on Map",
    sideHelpTitle: "Need help at home?",
    sideHelpDesc: "Find verified technicians near you quickly.",
    sideGetStarted: "Get Started",

    // Notifications
    techNotifTitle: "Notifications",
    techNotifMarkRead: "Mark all read",
    techNotifEmpty: "No notifications yet.",
    notifJustNow: "Just now",
    notifBookingSentTitle: "Booking Request Sent",
    notifBookingSentMsg: "Requested {service} with {technician}.",
    notifBookingCancelledTitle: "Booking Cancelled",
    notifBookingCancelledMsg:
      "Technician {technician} cancelled your {service} booking.",
    notifBookingAcceptedTitle: "Booking Confirmed",
    notifBookingAcceptedMsg:
      "Technician {technician} confirmed your {service} booking.",
    notifBookingCompletedTitle: "Service Completed",
    notifBookingCompletedMsg:
      "Technician {technician} marked your {service} job as completed.",

    // Dashboard Main Content
    dashHello: "Hello",
    dashHeroSub:
      "Choose a service below to locate verified technicians on the live map and book instantly.",
    dashAccountStatus: "Account Status: Verified Homeowner ✓",
    dashTaglineLine1: "Your Home.",
    dashTaglineLine2: "Our Priority.",
    dashKpiRequests: "My Requests",
    dashKpiNearby: "Available Technicians Nearby",
    dashKpiQuick: "Quick Booking",
    dashKpiQuickSub: "(2–3 Hours)",
    dashKpiTrusted: "Trusted & Verified Professionals",
    dashKpiTrustedSub: "Safe and reliable service",
    dashRecentTitle: "Your Recent Activity",
    dashViewAll: "View All",
    dashRecentEmpty:
      "No recent service requests yet. Select a category above to book your first technician.",
    dashServiceRequestSuffix: "Service Request",
    dashRequestedOn: "Requested on",
    dashStatusCompleted: "Completed",
    dashStatusPending: "Pending",
    dashSupportTitle: "Need help finding the right technician?",
    dashSupportDesc: "Our support team is here to help you.",
    dashContactSupport: "Contact Support",

    // Technician Dashboard
    techVerifiedBadge: "Verified Technician ✓",
    techHeroSub:
      "Manage your jobs, track your earnings, and grow your business with QuickBaas.lk.",
    techVerifiedStatus: "You are Verified Technician ✓",
    techSideDashboard: "Dashboard",
    techSideMyJobs: "My Jobs",
    techSideAvailability: "Availability",
    techSideEarnings: "Earnings",
    techSideReviews: "Reviews",
    techSideSupport: "Support",
    techSidePromoTitle: "Ready for Jobs?",
    techSidePromoDesc:
      "Keep your schedule updated to receive instant bookings.",
    techUpdateAvailability: "Update Availability",
    techKpiTotalJobs: "Total Jobs",
    techKpiCompletedJobs: "Completed Jobs",
    techKpiTotalEarnings: "Total Earnings",
    techKpiRating: "Rating",
    techUpcomingJobs: "Upcoming Jobs",
    techStatusConfirmed: "Confirmed",
    techGrowTitle: "Grow Your Business",
    techGrowDesc:
      "Get more bookings and increase your earnings with QuickBaas.lk.",
    techViewTips: "View Tips",
    techQuickActions: "Quick Actions",
    techManageSkills: "Manage Skills",
    techViewProfile: "View Profile",
    techAcceptJobBtn: "Accept Job",
    techOnlineStatusLabel: "Live Booking Status",

    // Dashboard Map, Directory & Profile Tabs
    mapShowing: "Showing:",
    mapAllCategories: "All Service Categories",
    mapAllCities: "All Cities (Sri Lanka)",
    mapUseLiveGps: "Use My Live GPS",
    mapRadarSub: "LIVE TECHNICIAN RADAR",
    mapRadarTitle: "Nearby Technicians on Map",
    mapVerifiedSub: "VERIFIED PROFESSIONALS",
    mapSelectBookTitle: "Select & Book a Technician",
    mapLoadingTechs: "Loading verified technicians from database...",
    mapNoTechsFound: "No verified technicians found for this filter yet.",
    mapShowAllTechs: "Show All Technicians",
    mapNicVerified: "NIC Verified",
    mapStartingFee: "Starting visit fee",
    mapPerVisit: "/ visit",
    mapBookNow: "Book Now",

    // Profile / Settings / Addresses Tabs
    profSavedAddressesTitle: "Saved Service Addresses",
    profBackBtn: "Back",
    profFullName: "Full Name:",
    profAccountStatus: "Account Status:",
    profDefaultAddress: "Default Address:",
    profPrimaryAddressLabel: "Primary Service Address",
    profDisplayNameLabel: "Display Name",

    // Booking Modal
    modalBookTitle: "Book",
    modalYourName: "Your Name",
    modalDescribeIssue: "Describe the Issue",
    modalIssuePlaceholder: "e.g., Kitchen sink pipe leaking urgently...",
    modalPreferredDate: "Preferred Date",
    modalTimeSlot: "Time Slot",
    modalServiceAddress: "Service Address & GPS Pin",
    modalUpdateGps: "Update Live GPS",
    modalConfirming: "Confirming Booking...",
    modalConfirmBtn: "Confirm & Send Booking Request",

    // Service Category Grid (Dashboard)
    gridTitle: "Browse All Services",
    gridSubtitle:
      "Select a service category to find verified technicians near you.",
    gridViewAllBtn: "View All Services",
    gridEmptySearch: "No service categories matched",
    srvMasons: "Masons",
    srvCarpenters: "Carpenters",
    srvPlumbers: "Plumbers",
    srvTile: "Tile",
    srvElectricians: "Electricians",
    srvPainters: "Painters",
    srvLandscaping: "Landscaping",
    srvStones: "Stones/ Sand/ Soil",
    srvEquipment: "Equipment Repairing",
    srvContractors: "Contractors",
    srvWelding: "Welding",
    srvAc: "A/C",
    srvProfessionals: "Professionals",
    srvConcrete: "Concrete Slab",
    srvCushion: "Cushion Works",
    srvGully: "Gully Bowser",
    srvWell: "Well",
    srvAluminium: "Aluminium",
    srvCeiling: "Ceiling",
    srvRentTools: "Rent Tools",
    srvChairWeavers: "Chair Weavers",
    srvCleaners: "Cleaners",
    srvVehicle: "Vehicle Repairs",
    srvCctv: "CCTV",
    srvCurtains: "Curtains",
    srvSolar: "Solar Panel Fixing",
    srvMovers: "Movers",
    srvPest: "Pest Control",
    srvDemolishers: "House Demolishers",
    srvRepairsOthers: "Repairs & Others",

    // Service Requests Section (Dashboard)
    reqSubTitle: "YOUR SERVICE REQUESTS",
    reqBookingsSuffix: "Bookings",
    reqTabRequested: "Requested",
    reqTabAccepted: "Accepted",
    reqTabInProgress: "In Progress",
    reqTabCompleted: "Completed",
    reqTabCancelled: "Cancelled",
    reqEmptyPrefix: "No",
    reqEmptySuffix: "service requests found.",
    reqBrowseBtn: "Browse Services",
    reqTechnicianLabel: "Technician:",
    reqIssueLabel: "Issue:",
    reqAddressLabel: "Address:",
    reqEstimatedFee: "Estimated Fee:",
    reqPaymentLabel: "Payment:",
    reqPaidSimulated: "Paid (Simulated) ✓",
    reqUnpaid: "Unpaid",
    reqPayBtn: "Pay Rs.",
  },

  si: {
    // Navbar
    navExplore: "සේවාවන් ගවේෂණය කරන්න",
    navHowItWorks: "ක්‍රියාත්මක වන ආකාරය",
    navAbout: "අප ගැන",
    navLogin: "පිවිසෙන්න",
    navJoinTech: "කාර්මික ශිල්පියෙකු ලෙස එක්වන්න",

    // Hero Section
    heroTitleMain: "පළපුරුදු කාර්මික ශිල්පීන් ඔබේ නිවසටම,",
    heroTitleHighlight: "ඔබට අවශ්‍ය වෙලාවට.",
    heroSubtitle:
      "ශ්‍රී ලංකාව පුරා සිටින පසුබිම පරීක්ෂා කළ ජලනල කාර්මිකයන්, විදුලි කාර්මිකයන්, වඩු කාර්මිකයන් සහ පිරිසිදු කිරීමේ ශිල්පීන් සමඟ ක්ෂණිකව සම්බන්ධ වන්න.",
    heroBadgeVerified1: "100% පසුබිම",
    heroBadgeVerified2: "තහවුරු කර ඇත",
    heroBadgePricing1: "පැහැදිලි ස්ථාවර",
    heroBadgePricing2: "මිල ගණන්",
    heroBadgeSatisfaction1: "විශ්වාසනීය",
    heroBadgeSatisfaction2: "සේවා වගකීම",
    heroFindPros: "ශිල්පීන් සොයන්න",

    // Categories Section (Home)
    catSubTitle: "සේවා කාණ්ඩ",
    catHeading: "වෘත්තීය සේවාවන් ගවේෂණය කරන්න",
    catViewAll: "සියලුම සේවා කාණ්ඩ බලන්න",
    catPlumberTitle: "ජලනල කාර්මික",
    catPlumberDesc: "නල කාන්දුවීම් සහ සවිකිරීම්",
    catElectricianTitle: "විදුලි කාර්මික",
    catElectricianDesc: "වයරින්, විදුලි පහන් සහ දෝෂ",
    catAcTitle: "A/C අලුත්වැඩියාව",
    catAcDesc: "සේවා කිරීම සහ ගෑස් පිරවීම",
    catCarpenterTitle: "වඩු කාර්මික",
    catCarpenterDesc: "ගෘහ භාණ්ඩ සහ දොර ජනෙල්",
    catPainterTitle: "පින්තාරු කාර්මික",
    catPainterDesc: "ඇතුළත සහ පිටත තීන්ත ආලේපය",
    catMasonTitle: "පෙදරේරු කාර්මික",
    catMasonDesc: "ටයිල් ඇල්ලීම සහ ඉදිකිරීම්",
    catCleaningTitle: "පිරිසිදු කිරීම",
    catCleaningDesc: "නිවස ගැඹුරින් පිරිසිදු කිරීම",
    catMoreTitle: "තවත් සේවාවන්",
    catMoreDesc: "CCTV, විදුලි උපකරණ සහ තවත් දේ",

    // How It Works Section
    hiwSubTitle: "සරල පියවර",
    hiwHeading: "QuickBaas ක්‍රියාත්මක වන ආකාරය",
    hiwDesc:
      "කිසිදු කරදරයකින් තොරව සරල පියවර තුනකින් ඔබේ නිවසේ අලුත්වැඩියා කටයුතු කරගන්න.",
    hiwLearnMore: "වැඩි විස්තර",
    hiwStep1Title: "සොයා වෙන්කරවා ගන්න",
    hiwStep1Desc:
      "ඔබට අවශ්‍ය සේවාව, පහසු වේලාව සහ ඔබේ ස්ථානය තෝරා වෙන්කරවා ගන්න.",
    hiwStep2Title: "තහවුරු කළ ශිල්පීන්",
    hiwStep2Desc:
      "ඔබේ ස්ථානයට ආසන්නතම, පසුබිම පරීක්ෂා කළ ඉහළම ශ්‍රේණිගත ශිල්පියා අපි සම්බන්ධ කරමු.",
    hiwStep3Title: "වැඩ අවසන් කර ගෙවන්න",
    hiwStep3Desc:
      "වෘත්තීයමය ලෙස වැඩ අවසන් වූ පසු ආරක්ෂිතව මාර්ගගතව හෝ අතට මුදල් ගෙවන්න.",

    // Features Banner
    featVerifiedTitle: "පොලිස් වාර්තා තහවුරු කළ ශිල්පීන්",
    featVerifiedDesc:
      "ඔබේ ආරක්ෂාව වෙනුවෙන් සෑම කාර්මික ශිල්පියෙකුම දැඩි පසුබිම් සහ අනන්‍යතා පරීක්ෂාවකට ලක් කෙරේ.",
    featPricingTitle: "පෙර දැනුම් දෙන මිල ගණන්",
    featPricingDesc:
      "සැඟවුණු ගාස්තු නොමැත. වෙන්කරවා ගැනීමට පෙර නිශ්චිත ගාස්තු දැනගන්න.",
    featSupportTitle: "කැපවූ පාරිභෝගික සහාය",
    featSupportDesc:
      "ඕනෑම වේලාවක ඔබට සහාය වීමට අපගේ කණ්ඩායම සිංහල, දෙමළ සහ ඉංග්‍රීසි භාෂාවලින් සූදානම්.",

    // CTA Banner
    ctaTitle: "ආරම්භ කිරීමට සූදානම්ද?",
    ctaDesc:
      "ඔබේ නිවසට සේවාවක් අවශ්‍ය ඕනෑම විටක දක්ෂ, තහවුරු කළ ප්‍රාදේශීය ශිල්පීන් සමඟ සම්බන්ධ වන්න.",
    ctaJoinBtn: "දැන්ම එක්වන්න",

    // Footer
    footerDesc:
      "ශ්‍රී ලංකාවේ ඔබගේ සියලුම නිවාස සේවා අවශ්‍යතා සඳහා ඔබ අසල සිටින විශ්වාසවන්ත කාර්මික ශිල්පීන් සොයා බඳවා ගන්න",
    footerBecomeTech: "කාර්මික ශිල්පියෙකු වන්න",
    footerAddService: "ඔබේ සේවාව එක් කරන්න",
    footerManageProfile: "ඔබේ ගිණුම කළමනාකරණය කරන්න",
    footerBookingGuide: "වෙන්කරවා ගැනීමේ මාර්ගෝපදේශය",
    footerServiceGuide: "සේවා නීතිරීති",
    footerHelpSupport: "උදව් සහ සහාය",
    footerFaq: "නිතර අසන ප්‍රශ්න (FAQ)",
    footerContactUs: "අප අමතන්න",
    footerSupportCenter: "සහාය මධ්‍යස්ථානය",
    footerTerms: "නියමයන් සහ කොන්දේසි",
    footerAboutUs: "අප ගැන",
    footerAboutQb: "QuickBaas.lk පිළිබඳව",
    footerOurMission: "අපගේ මෙහෙවර",
    footerPrivacy: "පෞද්ගලිකත්ව ප්‍රතිපත්තිය",
    footerCareers: "රැකියා අවස්ථා",
    footerConnect: "අප සමඟ සම්බන්ධ වන්න",
    footerSupportLabel: "සහාය",
    footerRights: "© 2026 QuickBaas.lk - සියලුම හිමිකම් ඇවිරිණි",

    // Shared Validation Messages
    errorInvalidEmail:
      "කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න (උදා: name@example.com).",
    errorWeakPassword:
      "මුරපදය අවම වශයෙන් අක්ෂර 8ක් විය යුතු අතර ඉංග්‍රීසි අකුරු, ඉලක්කම් සහ සංකේත (@, #, $, !) ඇතුළත් විය යුතුය.",
    loginInvalidIdentifier:
      "කරුණාකර වලංගු විද්‍යුත් තැපෑලක් හෝ ශ්‍රී ලාංකික දුරකථන අංකයක් (+94 / 07X) ඇතුළත් කරන්න.",

    // Login Page
    loginWelcome: "නැවතත් සාදරයෙන් පිළිගනිමු!",
    loginSubtitle: "ඔබගේ QuickBaas.lk ගිණුමට පිවිසීමට විස්තර ඇතුළත් කරන්න.",
    loginEmailLabel: "විද්‍යුත් තැපෑල හෝ දුරකථන අංකය",
    loginPasswordLabel: "මුරපදය",
    loginPasswordPlaceholder: "අවම වශයෙන් අක්ෂර 8ක්",
    loginForgot: "මුරපදය අමතක වුණාද?",
    loginSubmit: "පිවිසෙන්න",
    loginOr: "හෝ",
    loginGoogle: "Google ගිණුමෙන් පිවිසෙන්න",
    loginNoAccount: "තවමත් ගිණුමක් නොමැතිද?",
    loginRegister: "ලියාපදිංචි වන්න",
    loginError:
      "කරුණාකර ඔබගේ විද්‍යුත් තැපෑල/දුරකථන අංකය සහ මුරපදය ඇතුළත් කරන්න.",

    // Sign Up Page
    signupTitle: "ලියාපදිංචි වන්න",
    signupSubtitle: "ඔබගේ QuickBaas.lk ගිණුම සාදා අදම ආරම්භ කරන්න",
    signupFirstName: "මුල් නම",
    signupLastName: "අවසන් නම",
    signupEmail: "විද්‍යුත් තැපෑල (Email)",
    signupPassword: "මුරපදය (අකුරු, ඉලක්කම් සහ සංකේත සමඟ අක්ෂර 8+)",
    signupConfirmPassword: "මුරපදය තහවුරු කරන්න",
    signupAcceptTerms: "මම පිළිගනිමි",
    signupTerms: "භාවිත නියමයන්",
    signupPrivacy: "රහස්‍යතා ප්‍රතිපත්තිය",
    signupSubmit: "ලියාපදිංචි වන්න",
    signupGoogle: "Google හරහා ලියාපදිංචි වන්න",
    signupHaveAccount: "දැනටමත් ගිණුමක් තිබේද?",
    signupLoginHere: "මෙතැනින් පිවිසෙන්න.",
    signupErrorRequired: "කරුණාකර සියලුම අත්‍යවශ්‍ය කොටස් පුරවන්න.",
    signupErrorLength: "මුරපදය අවම වශයෙන් අක්ෂර 8ක් විය යුතුය.",
    signupErrorMismatch: "මුරපද දෙක නොගැළපේ.",
    signupErrorTerms:
      "කරුණාකර භාවිත නියමයන් සහ රහස්‍යතා ප්‍රතිපත්තිය පිළිගන්න.",

    // Technician Registration Page
    techRegTitle: "කාර්මික ශිල්පී ලියාපදිංචිය",
    techRegSubtitle:
      "QuickBaas.lk සමඟ එක්ව වැඩි අවස්ථා සමඟ ඔබේ ව්‍යාපාරය දියුණු කරගන්න.",
    techStep1: "මූලික තොරතුරු",
    techStep2: "කුසලතා සහ සේවා",
    techStep3: "ලේඛන",
    techFirstNamePlaceholder: "ඔබේ මුල් නම ඇතුළත් කරන්න",
    techLastNamePlaceholder: "ඔබේ අවසන් නම ඇතුළත් කරන්න",
    techPhoneLabel: "දුරකථන අංකය",
    techPhonePlaceholder: "+94 7X XXX XXXX",
    techEmailOptional: "විද්‍යුත් තැපෑල (අත්‍යවශ්‍ය නොවේ)",
    techEmailPlaceholder: "ඔබේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න",
    techPasswordPlaceholder: "අකුරු, ඉලක්කම් සහ සංකේත (අක්ෂර 8+)",
    techConfirmPlaceholder: "මුරපදය නැවත ඇතුළත් කරන්න",
    techNextStep: "ඊළඟ පියවර",
    techBack: "ආපසු",
    techSubmitBtn: "ලියාපදිංචිය යොමු කරන්න",
    techSelectSkillsLabel: "ප්‍රධාන කුසලතා තෝරන්න (උපරිම 5ක් දක්වා)",
    techSearchSkills: "කුසලතා 30 අතරින් සොයන්න...",
    techDistrictLabel: "ප්‍රධාන සේවා දිස්ත්‍රික්කය",
    techSelectDistrict: "ඔබේ දිස්ත්‍රික්කය තෝරන්න",
    techHourlyRateLabel: "පැයක මූලික ගාස්තුව (LKR)",
    techHourlyRatePlaceholder: "උදා: 1500",
    techDescriptionLabel: "ඔබේ සේවාව පිළිබඳ කෙටි විස්තරයක්",
    techDescriptionPlaceholder:
      "ඔබේ පළපුරුද්ද, සුදුසුකම් සහ ඔබ විශේෂඥතාව දක්වන වැඩ පිළිබඳව විස්තර කරන්න...",
    techNicFrontLabel: "ජා.හැ.ප. (NIC) ඉදිරිපස",
    techNicBackLabel: "ජා.හැ.ප. (NIC) පසුපස",
    techUploadFront: "පැහැදිලි NIC ඉදිරිපස උඩුගත කරන්න",
    techUploadBack: "පැහැදිලි NIC පසුපස උඩුගත කරන්න",
    techLiveFaceLabel: "සජීවී මුහුණේ ඡායාරූපය",
    techTakeLivePhoto: "සජීවී මුහුණේ ඡායාරූපයක් ගන්න",
    techLiveCameraHint: "සජීවී කැමරාවෙන් පමණි",
    techCaptureBtn: "ඡායාරූපය ගන්න",
    techFaceCaptured: "තහවුරු විය",
    techRetakeBtn: "නැවත ගන්න",
    techErrorCameraAccess:
      "කැමරා අවසරය ප්‍රතික්ෂේප වී ඇත හෝ කැමරාව ලබා ගත නොහැක. සජීවී මුහුණේ ඡායාරූපය ගැනීමට කරුණාකර කැමරා අවසරය ලබා දෙන්න.",
    techErrorLiveFace:
      "ඔබේ අනන්‍යතාවය තහවුරු කිරීම සඳහා කරුණාකර සජීවී මුහුණේ ඡායාරූපයක් ගන්න.",
    techErrorMaxSkills:
      "ඔබට තෝරා ගත හැක්කේ උපරිම වශයෙන් ප්‍රධාන කුසලතා 5ක් පමණි.",
    techErrorInvalidImage:
      "කරුණාකර වලංගු රූප ගොනුවක් (JPG, PNG, හෝ WebP) උඩුගත කරන්න.",
    techErrorPhone:
      "කරුණාකර වලංගු ශ්‍රී ලාංකික දුරකථන අංකයක් ඇතුළත් කරන්න (උදා: +94 7X XXX XXXX හෝ 07X XXX XXXX).",
    techErrorSelectSkill:
      "කරුණාකර අවම වශයෙන් ප්‍රධාන කුසලතා 1ක් තෝරන්න (උපරිම 5ක් දක්වා).",
    techErrorDistrict: "කරුණාකර ඔබේ ප්‍රධාන සේවා දිස්ත්‍රික්කය තෝරන්න.",
    techErrorRate: "කරුණාකර LKR වලින් වලංගු පැයක මූලික ගාස්තුවක් ඇතුළත් කරන්න.",
    techErrorDesc:
      "කරුණාකර ඔබේ වැඩ පිළිබඳ කෙටි විස්තරයක් ඇතුළත් කරන්න (අවම අක්ෂර 15ක්).",
    techErrorNic:
      "කරුණාකර ඔබේ ජාතික හැඳුනුම්පතේ (NIC) ඉදිරිපස සහ පසුපස පැහැදිලි ඡායාරූප දෙකම උඩුගත කරන්න.",
    techDobLabel: "උපන් දිනය",
    techErrorDobAge:
      "කාර්මික ශිල්පියෙකු ලෙස ලියාපදිංචි වීමට අවම වශයෙන් වයස අවුරුදු 18ක් සම්පූර්ණ විය යුතුය.",
    techAddressLabel: "සේවාව සපයන නිශ්චිත ලිපිනය",
    techAddressPlaceholder: "උදා: නො. 45, ගාලු පාර, දෙහිවල",
    techErrorAddress:
      "කරුණාකර ඔබ සේවාව සපයන නිශ්චිත ලිපිනය ඇතුළත් කරන්න (අවම අක්ෂර 8ක්).",

    // Dashboard Navbar & Sidebar
    dashSearchPlaceholder: "සේවාවක් සොයන්න...",
    dashProfile: "මගේ ගිණුම",
    dashAddresses: "සුරැකි ලිපිනයන්",
    dashSettings: "ගිණුම් සැකසුම්",
    dashLogout: "ඉවත් වන්න",
    dashVerifiedBadge: "තහවුරු කළ නිවාස හිමියෙකි ✓",
    sideServices: "සේවාවන්",
    sideRequests: "මගේ සේවා ඉල්ලීම්",
    sideMap: "සිතියමේ කාර්මික ශිල්පීන්",
    sideHelpTitle: "නිවසට උදව්වක් අවශ්‍යද?",
    sideHelpDesc: "ඔබ අසල සිටින තහවුරු කළ කාර්මික ශිල්පීන් ඉක්මනින් සොයාගන්න.",
    sideGetStarted: "ආරම්භ කරන්න",

    // Notifications
    techNotifTitle: "දැනුම්දීම්",
    techNotifMarkRead: "සියල්ල කියවූ ලෙස සලකුණු කරන්න",
    techNotifEmpty: "තවමත් දැනුම්දීම් නොමැත.",
    notifJustNow: "දැන්",
    notifBookingSentTitle: "වෙන්කරවා ගැනීමේ ඉල්ලීම යවන ලදී",
    notifBookingSentMsg: "{technician} සමඟ {service} සේවාව ඉල්ලුම් කරන ලදී.",
    notifBookingCancelledTitle: "වෙන්කරවා ගැනීම අවලංගු කරන ලදී",
    notifBookingCancelledMsg:
      "කාර්මික ශිල්පී {technician} විසින් ඔබේ {service} වෙන්කරවා ගැනීම අවලංගු කරන ලදී.",
    notifBookingAcceptedTitle: "වෙන්කරවා ගැනීම තහවුරු කරන ලදී",
    notifBookingAcceptedMsg:
      "කාර්මික ශිල්පී {technician} විසින් ඔබේ {service} වෙන්කරවා ගැනීම තහවුරු කරන ලදී.",
    notifBookingCompletedTitle: "සේවාව සම්පූර්ණ කරන ලදී",
    notifBookingCompletedMsg:
      "කාර්මික ශිල්පී {technician} විසින් ඔබේ {service} වැඩය සම්පූර්ණ කළ බව සලකුණු කර ඇත.",

    // Dashboard Main Content
    dashHello: "ආයුබෝවන්",
    dashHeroSub:
      "සජීවී සිතියම මත තහවුරු කළ කාර්මික ශිල්පීන් සොයා ගැනීමට සහ වෙන්කරවා ගැනීමට පහත සේවාවක් තෝරන්න.",
    dashAccountStatus: "ගිණුම් තත්ත්වය: තහවුරු කළ නිවාස හිමියෙකි ✓",
    dashTaglineLine1: "ඔබේ නිවස.",
    dashTaglineLine2: "අපේ ප්‍රමුඛතාවයයි.",
    dashKpiRequests: "මගේ ඉල්ලීම්",
    dashKpiNearby: "අසල සිටින කාර්මික ශිල්පීන්",
    dashKpiQuick: "ඉක්මන් වෙන්කරවා ගැනීම",
    dashKpiQuickSub: "(පැය 2–3 ඇතුළත)",
    dashKpiTrusted: "විශ්වාසවන්ත හා තහවුරු කළ වෘත්තිකයන්",
    dashKpiTrustedSub: "ආරක්ෂිත සහ විශ්වාසනීය සේවාව",
    dashRecentTitle: "ඔබගේ මෑත ක්‍රියාකාරකම්",
    dashViewAll: "සියල්ල බලන්න",
    dashRecentEmpty:
      "තවමත් මෑත සේවා ඉල්ලීම් නොමැත. ඔබගේ පළමු කාර්මික ශිල්පියා වෙන්කරවා ගැනීමට ඉහත සේවා කාණ්ඩයක් තෝරන්න.",
    dashServiceRequestSuffix: "සේවා ඉල්ලීම",
    dashRequestedOn: "ඉල්ලූ දිනය",
    dashStatusCompleted: "සම්පූර්ණයි",
    dashStatusPending: "පොරොත්තුවෙන්",
    dashSupportTitle: "නිවැරදි කාර්මික ශිල්පියා සොයා ගැනීමට උදව් අවශ්‍යද?",
    dashSupportDesc: "අපගේ සහාය කණ්ඩායම ඔබට උදව් කිරීමට සූදානම්.",
    dashContactSupport: "සහාය අමතන්න",

    // Technician Dashboard
    techVerifiedBadge: "තහවුරු කළ කාර්මික ශිල්පියෙකි ✓",
    techHeroSub:
      "ඔබේ වැඩ කළමනාකරණය කරන්න, ඉපැයීම් නිරීක්ෂණය කරන්න, සහ QuickBaas.lk සමඟ ඔබේ ව්‍යාපාරය දියුණු කරගන්න.",
    techVerifiedStatus: "ඔබ තහවුරු කළ කාර්මික ශිල්පියෙකි ✓",
    techSideDashboard: "උපකරණ පුවරුව",
    techSideMyJobs: "මගේ වැඩ",
    techSideAvailability: "ලබා ගත හැකි වේලාවන්",
    techSideEarnings: "ඉපැයීම්",
    techSideReviews: "සමාලෝචන",
    techSideSupport: "සහාය",
    techSidePromoTitle: "වැඩ සඳහා සූදානම්ද?",
    techSidePromoDesc:
      "ක්ෂණික වෙන්කරවා ගැනීම් ලබා ගැනීමට ඔබේ කාලසටහන යාවත්කාලීනව තබා ගන්න.",
    techUpdateAvailability: "කාලසටහන යාවත්කාලීන කරන්න",
    techKpiTotalJobs: "මුළු වැඩ ප්‍රමාණය",
    techKpiCompletedJobs: "සම්පූර්ණ කළ වැඩ",
    techKpiTotalEarnings: "මුළු ඉපැයීම්",
    techKpiRating: "ශ්‍රේණිගත කිරීම",
    techUpcomingJobs: "ඉදිරි වැඩ කටයුතු",
    techStatusConfirmed: "තහවුරු කළ",
    techGrowTitle: "ඔබේ ව්‍යාපාරය දියුණු කරගන්න",
    techGrowDesc:
      "QuickBaas.lk සමඟ තවත් ඇණවුම් ලබාගෙන ඔබේ ආදායම වැඩි කරගන්න.",
    techViewTips: "උපදෙස් බලන්න",
    techQuickActions: "ක්ෂණික ක්‍රියාමාර්ග",
    techManageSkills: "කුසලතා කළමනාකරණය",
    techViewProfile: "ගිණුම බලන්න",
    techAcceptJobBtn: "වැඩය භාරගන්න",
    techOnlineStatusLabel: "සජීවී වෙන්කරවා ගැනීමේ තත්ත්වය",

    // Dashboard Map, Directory & Profile Tabs
    mapShowing: "පෙන්වන්නේ:",
    mapAllCategories: "සියලුම සේවා කාණ්ඩ",
    mapAllCities: "සියලුම නගර (ශ්‍රී ලංකාව)",
    mapUseLiveGps: "මගේ සජීවී GPS භාවිතා කරන්න",
    mapRadarSub: "සජීවී කාර්මික ශිල්පී රේඩාර්",
    mapRadarTitle: "සිතියමේ අසල සිටින කාර්මික ශිල්පීන්",
    mapVerifiedSub: "තහවුරු කළ වෘත්තිකයන්",
    mapSelectBookTitle: "කාර්මික ශිල්පියෙකු තෝරා වෙන්කරවා ගන්න",
    mapLoadingTechs:
      "දත්ත ගබඩාවෙන් තහවුරු කළ කාර්මික ශිල්පීන් පූරණය වෙමින් පවතී...",
    mapNoTechsFound:
      "මෙම පෙරහන සඳහා තහවුරු කළ කාර්මික ශිල්පීන් තවමත් හමු නොවීය.",
    mapShowAllTechs: "සියලුම කාර්මික ශිල්පීන් පෙන්වන්න",
    mapNicVerified: "ජා.හැ.ප. තහවුරුයි",
    mapStartingFee: "ආරම්භක පැමිණීමේ ගාස්තුව",
    mapPerVisit: "/ පැමිණීමකට",
    mapBookNow: "දැන් වෙන්කරවා ගන්න",

    // Profile / Settings / Addresses Tabs
    profSavedAddressesTitle: "සුරැකි සේවා ලිපිනයන්",
    profBackBtn: "ආපසු",
    profFullName: "සම්පූර්ණ නම:",
    profAccountStatus: "ගිණුම් තත්ත්වය:",
    profDefaultAddress: "ප්‍රධාන ලිපිනය:",
    profPrimaryAddressLabel: "ප්‍රධාන සේවා ලිපිනය",
    profDisplayNameLabel: "ප්‍රදර්ශනය වන නම",

    // Booking Modal
    modalBookTitle: "වෙන්කරවා ගන්න:",
    modalYourName: "ඔබේ නම",
    modalDescribeIssue: "ගැටලුව විස්තර කරන්න",
    modalIssuePlaceholder: "උදා: මුළුතැන්ගෙයි සින්ක් නලය කාන්දු වේ...",
    modalPreferredDate: "කැමති දිනය",
    modalTimeSlot: "වේලා කාලය",
    modalServiceAddress: "සේවා ලිපිනය සහ GPS ස්ථානය",
    modalUpdateGps: "සජීවී GPS යාවත්කාලීන කරන්න",
    modalConfirming: "වෙන්කරවා ගැනීම තහවුරු වෙමින් පවතී...",
    modalConfirmBtn: "තහවුරු කර සේවා ඉල්ලීම යවන්න",

    // Service Category Grid (Dashboard)
    gridTitle: "සියලුම සේවාවන් පිරික්සන්න",
    gridSubtitle:
      "ඔබ අසල සිටින තහවුරු කළ කාර්මික ශිල්පීන් සොයා ගැනීමට සේවා කාණ්ඩයක් තෝරන්න.",
    gridViewAllBtn: "සියලුම සේවාවන් බලන්න",
    gridEmptySearch: "ගැලපෙන සේවා කාණ්ඩ හමු නොවීය:",
    srvMasons: "පෙදරේරු ශිල්පීන්",
    srvCarpenters: "වඩු කාර්මිකයන්",
    srvPlumbers: "ජලනල කාර්මිකයන්",
    srvTile: "ටයිල් කාර්මිකයන්",
    srvElectricians: "විදුලි කාර්මිකයන්",
    srvPainters: "පින්තාරු ශිල්පීන්",
    srvLandscaping: "උද්‍යාන අලංකරණය",
    srvStones: "ගල් / වැලි / පස්",
    srvEquipment: "උපකරණ අලුත්වැඩියාව",
    srvContractors: "කොන්ත්‍රාත්කරුවන්",
    srvWelding: "වෙල්ඩින් වැඩ",
    srvAc: "වායු සමීකරණ (A/C)",
    srvProfessionals: "වෘත්තිකයන්",
    srvConcrete: "කොන්ක්‍රීට් ස්ලැබ්",
    srvCushion: "කුෂන් වැඩ",
    srvGully: "ගලි බවුසර්",
    srvWell: "ළිං කැපීම/පිරිසිදු කිරීම",
    srvAluminium: "ඇලුමිනියම් වැඩ",
    srvCeiling: "සිවිලිම් වැඩ",
    srvRentTools: "උපකරණ කුලියට දීම",
    srvChairWeavers: "පුටු විවීම",
    srvCleaners: "පිරිසිදු කරන්නන්",
    srvVehicle: "වාහන අලුත්වැඩියාව",
    srvCctv: "CCTV සවිකිරීම",
    srvCurtains: "තිර රෙදි",
    srvSolar: "සූර්ය පැනල සවිකිරීම",
    srvMovers: "භාණ්ඩ ප්‍රවාහනය",
    srvPest: "පළිබෝධ පාලනය",
    srvDemolishers: "නිවාස කඩා ඉවත් කිරීම",
    srvRepairsOthers: "අලුත්වැඩියා සහ වෙනත්",

    // Service Requests Section (Dashboard)
    reqSubTitle: "ඔබගේ සේවා ඉල්ලීම්",
    reqBookingsSuffix: "වෙන්කරවා ගැනීම්",
    reqTabRequested: "ඉල්ලීම් කළ",
    reqTabAccepted: "පිළිගත්",
    reqTabInProgress: "ක්‍රියාත්මක වෙමින් පවතින",
    reqTabCompleted: "සම්පූර්ණ කළ",
    reqTabCancelled: "අවලංගු කළ",
    reqEmptyPrefix: "කිසිදු",
    reqEmptySuffix: "සේවා ඉල්ලීමක් හමු නොවීය.",
    reqBrowseBtn: "සේවාවන් බලන්න",
    reqTechnicianLabel: "කාර්මික ශිල්පියා:",
    reqIssueLabel: "ගැටලුව:",
    reqAddressLabel: "ලිපිනය:",
    reqEstimatedFee: "ඇස්තමේන්තුගත ගාස්තුව:",
    reqPaymentLabel: "ගෙවීම:",
    reqPaidSimulated: "ගෙවා ඇත ✓",
    reqUnpaid: "නොගෙවූ",
    reqPayBtn: "ගෙවන්න රු.",
  },

  ta: {
    // Navbar
    navExplore: "சேவைகளை ஆராயுங்கள்",
    navHowItWorks: "எப்படி செயல்படுகிறது",
    navAbout: "எங்களைப் பற்றி",
    navLogin: "உள்நுழைக",
    navJoinTech: "தொழில்நுட்பவியலாளராக இணையுங்கள்",

    // Hero Section
    heroTitleMain:
      "அனுபவம் வாய்ந்த தொழில்நுட்பவியலாளர்கள் உங்கள் வீட்டு வாசலில்,",
    heroTitleHighlight: "உடனடியாக.",
    heroSubtitle:
      "இலங்கை முழுவதும் பின்னணி சரிபார்க்கப்பட்ட பிளம்பர்கள், எலக்ட்ரீஷியன்கள், தச்சர்கள் மற்றும் துப்புரவு நிபுணர்களுடன் உடனடியாக இணையுங்கள்.",
    heroBadgeVerified1: "100% பின்னணி",
    heroBadgeVerified2: "சரிபார்க்கப்பட்டது",
    heroBadgePricing1: "வெளிப்படையான",
    heroBadgePricing2: "நிலையான கட்டணம்",
    heroBadgeSatisfaction1: "திருப்தி",
    heroBadgeSatisfaction2: "உத்தரவாதம்",
    heroFindPros: "நிபுணர்களைக் கண்டறியவும்",

    // Categories Section (Home)
    catSubTitle: "சேவை வகைகள்",
    catHeading: "தொழில்முறை சேவைகளை ஆராயுங்கள்",
    catViewAll: "அனைத்து வகைகளையும் காண்க",
    catPlumberTitle: "பிளம்பர்",
    catPlumberDesc: "கசிவுகள், குழாய்கள் மற்றும் பொருத்துதல்கள்",
    catElectricianTitle: "எலக்ட்ரீஷியன்",
    catElectricianDesc: "வயரிங், விளக்குகள் மற்றும் பழுதுகள்",
    catAcTitle: "A/C பழுதுபார்ப்பு",
    catAcDesc: "சேவை மற்றும் எரிவாயு நிரப்புதல்",
    catCarpenterTitle: "தச்சர்",
    catCarpenterDesc: "மரச்சாமான்கள் மற்றும் கதவுகள்",
    catPainterTitle: "பெயிண்டர்",
    catPainterDesc: "உட்புறம் மற்றும் வெளிப்புறம்",
    catMasonTitle: "மேசன்",
    catMasonDesc: "டைல்ஸ் மற்றும் கட்டுமானம்",
    catCleaningTitle: "சுத்தம் செய்தல்",
    catCleaningDesc: "வீட்டை முழுமையாக சுத்தம் செய்தல்",
    catMoreTitle: "மேலும் சேவைகள்",
    catMoreDesc: "CCTV, உபகரணங்கள் மற்றும் பல",

    // How It Works Section
    hiwSubTitle: "எளிய படிகள்",
    hiwHeading: "QuickBaas எவ்வாறு செயல்படுகிறது",
    hiwDesc:
      "எந்த சிரமமும் இன்றி மூன்று எளிய படிகளில் உங்கள் வீட்டு பழுதுபார்ப்புகளைச் செய்து கொள்ளுங்கள்.",
    hiwLearnMore: "மேலும் அறிக",
    hiwStep1Title: "தேடி முன்பதிவு செய்யுங்கள்",
    hiwStep1Desc:
      "உங்களுக்குத் தேவையான சேவையைத் தேர்ந்தெடுத்து, விருப்பமான நேரத்தை முன்பதிவு செய்யுங்கள்.",
    hiwStep2Title: "சரிபார்க்கப்பட்ட நிபுணர்கள்",
    hiwStep2Desc:
      "உங்கள் இடத்திற்கு அருகிலுள்ள சிறந்த, பின்னணி சரிபார்க்கப்பட்ட நிபுணரை நாங்கள் இணைக்கிறோம்.",
    hiwStep3Title: "வேலை முடிந்ததும் பணம் செலுத்துங்கள்",
    hiwStep3Desc:
      "வேலை நேர்த்தியாக முடிந்ததும் பாதுகாப்பாக ஆன்லைனில் அல்லது பணமாக செலுத்துங்கள்.",

    // Features Banner
    featVerifiedTitle: "காவல்துறை சரிபார்க்கப்பட்ட நிபுணர்கள்",
    featVerifiedDesc:
      "உங்கள் பாதுகாப்பிற்காக ஒவ்வொரு தொழில்நுட்பவியலாளரும் கடுமையான பின்னணி சரிபார்ப்புக்கு உட்படுத்தப்படுகிறார்கள்.",
    featPricingTitle: "முன்கூட்டிய விலை நிர்ணயம்",
    featPricingDesc:
      "மறைமுக கட்டணங்கள் இல்லை. முன்பதிவு செய்வதற்கு முன்பே சரியான கட்டணத்தை அறிந்து கொள்ளுங்கள்.",
    featSupportTitle: "அர்ப்பணிப்புள்ள ஆதரவு",
    featSupportDesc:
      "எந்த நேரத்திலும் உங்களுக்கு உதவ எங்கள் குழு சிங்களம், தமிழ் மற்றும் ஆங்கிலத்தில் உள்ளது.",

    // CTA Banner
    ctaTitle: "தொடங்கத் தயாரா?",
    ctaDesc:
      "உங்கள் வீட்டிற்கு பராமரிப்பு தேவைப்படும் போதெல்லாம் திறமையான, சரிபார்க்கப்பட்ட உள்ளூர் நிபுணர்களுடன் இணையுங்கள்.",
    ctaJoinBtn: "இப்போதே இணையுங்கள்",

    // Footer
    footerDesc:
      "இலங்கையில் உங்கள் அனைத்து வீட்டு சேவை தேவைகளுக்கும் அருகிலுள்ள நம்பகமான தொழில்நுட்பவியலாளர்களைக் கண்டறியவும்",
    footerBecomeTech: "தொழில்நுட்பவியலாளராகுங்கள்",
    footerAddService: "உங்கள் சேவையைச் சேர்க்கவும்",
    footerManageProfile: "சுயவிவரத்தை நிர்வகிக்கவும்",
    footerBookingGuide: "முன்பதிவு வழிகாட்டி",
    footerServiceGuide: "சேவை வழிகாட்டுதல்கள்",
    footerHelpSupport: "உதவி & ஆதரவு",
    footerFaq: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    footerContactUs: "தொடர்பு கொள்ளவும்",
    footerSupportCenter: "ஆதரவு மையம்",
    footerTerms: "விதிமுறைகள் & நிபந்தனைகள்",
    footerAboutUs: "எங்களைப் பற்றி",
    footerAboutQb: "QuickBaas.lk பற்றி",
    footerOurMission: "எங்கள் நோக்கம்",
    footerPrivacy: "தனியுரிமைக் கொள்கை",
    footerCareers: "வேலைவாய்ப்புகள்",
    footerConnect: "எங்களுடன் இணையுங்கள்",
    footerSupportLabel: "ஆதரவு",
    footerRights: "© 2026 QuickBaas.lk - அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை",

    // Shared Validation Messages
    errorInvalidEmail:
      "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும் (உதா: name@example.com).",
    errorWeakPassword:
      "கடவுச்சொல் குறைந்தது 8 எழுத்துக்கள் மற்றும் எழுத்துக்கள், எண்கள், குறியீடுகளைக் (@, #, $, !) கொண்டிருக்க வேண்டும்.",
    loginInvalidIdentifier:
      "சரியான மின்னஞ்சல் முகவரி அல்லது இலங்கை தொலைபேசி எண்ணை (+94 / 07X) உள்ளிடவும்.",

    // Login Page
    loginWelcome: "மீண்டும் வருக!",
    loginSubtitle: "உங்கள் QuickBaas.lk கணக்கில் தொடர உள்நுழையவும்.",
    loginEmailLabel: "மின்னஞ்சல் அல்லது தொலைபேசி எண்",
    loginPasswordLabel: "கடவுச்சொல்",
    loginPasswordPlaceholder: "குறைந்தது 8 எழுத்துக்கள்",
    loginForgot: "கடவுச்சொல்லை மறந்துவிட்டீர்களா?",
    loginSubmit: "உள்நுழைக",
    loginOr: "அல்லது",
    loginGoogle: "Google மூலம் உள்நுழையவும்",
    loginNoAccount: "கணக்கு இல்லையா?",
    loginRegister: "பதிவு செய்யவும்",
    loginError:
      "உங்கள் மின்னஞ்சல்/தொலைபேசி எண் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.",

    // Sign Up Page
    signupTitle: "பதிவு செய்க",
    signupSubtitle: "உங்கள் QuickBaas.lk கணக்கை உருவாக்கித் தொடங்குங்கள்",
    signupFirstName: "முதல் பெயர்",
    signupLastName: "கடைசி பெயர்",
    signupEmail: "மின்னஞ்சல்",
    signupPassword: "கடவுச்சொல் (8+ எழுத்துக்கள், எண்கள் & குறியீடுகள்)",
    signupConfirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    signupAcceptTerms: "நான் ஏற்றுக்கொள்கிறேன்",
    signupTerms: "பயன்பாட்டு விதிமுறைகள்",
    signupPrivacy: "தனியுரிமைக் கொள்கை",
    signupSubmit: "பதிவு செய்க",
    signupGoogle: "Google மூலம் பதிவு செய்க",
    signupHaveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    signupLoginHere: "இங்கே உள்நுழையவும்.",
    signupErrorRequired: "தேவையான அனைத்து விவரங்களையும் நிரப்பவும்.",
    signupErrorLength: "கடவுச்சொல் குறைந்தது 8 எழுத்துக்கள் இருக்க வேண்டும்.",
    signupErrorMismatch: "கடவுச்சொற்கள் பொருந்தவில்லை.",
    signupErrorTerms:
      "பயன்பாட்டு விதிமுறைகள் மற்றும் தனியுரிமைக் கொள்கையை ஏற்கவும்.",

    // Technician Registration Page
    techRegTitle: "தொழில்நுட்பவியலாளர் பதிவு",
    techRegSubtitle:
      "QuickBaas.lk உடன் இணைந்து அதிக வாய்ப்புகளுடன் உங்கள் தொழிலை வளர்த்துக் கொள்ளுங்கள்.",
    techStep1: "அடிப்படைத் தகவல்கள்",
    techStep2: "திறன்கள் & சேவைகள்",
    techStep3: "ஆவணங்கள்",
    techFirstNamePlaceholder: "உங்கள் முதல் பெயரை உள்ளிடவும்",
    techLastNamePlaceholder: "உங்கள் கடைசி பெயரை உள்ளிடவும்",
    techPhoneLabel: "தொலைபேசி எண்",
    techPhonePlaceholder: "+94 7X XXX XXXX",
    techEmailOptional: "மின்னஞ்சல் (விரும்பினால்)",
    techEmailPlaceholder: "உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்",
    techPasswordPlaceholder: "8+ எழுத்துக்கள், எண்கள் & குறியீடுகள்",
    techConfirmPlaceholder: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    techNextStep: "அடுத்த படி",
    techBack: "பின்செல்",
    techSubmitBtn: "சமர்ப்பி",
    techSelectSkillsLabel:
      "முதன்மை திறன்களைத் தேர்ந்தெடுக்கவும் (அதிகபட்சம் 5)",
    techSearchSkills: "30 திறன்களில் இருந்து தேடுங்கள்...",
    techDistrictLabel: "முதன்மை சேவை மாவட்டம்",
    techSelectDistrict: "உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்",
    techHourlyRateLabel: "அடிப்படை மணிநேர கட்டணம் (LKR)",
    techHourlyRatePlaceholder: "உதா: 1500",
    techDescriptionLabel: "உங்கள் பணி பற்றிய சுருக்கமான விளக்கம்",
    techDescriptionPlaceholder:
      "உங்கள் அனுபவம், தகுதிகள் மற்றும் நீங்கள் நிபுணத்துவம் பெற்ற வேலை வகைகளை விவரிக்கவும்...",
    techNicFrontLabel: "தேசிய அடையாள அட்டை (NIC) முன்பக்கம்",
    techNicBackLabel: "தேசிய அடையாள அட்டை (NIC) பின்பக்கம்",
    techUploadFront: "தெளிவான NIC முன்பக்கத்தைப் பதிவேற்றவும்",
    techUploadBack: "தெளிவான NIC பின்பக்கத்தைப் பதிவேற்றவும்",
    techLiveFaceLabel: "நேரடி முகப் புகைப்படம்",
    techTakeLivePhoto: "நேரடி முகப் புகைப்படம் எடுக்கவும்",
    techLiveCameraHint: "நேரடி கேமரா மட்டும்",
    techCaptureBtn: "படம் எடு",
    techFaceCaptured: "சரிபார்க்கப்பட்டது",
    techRetakeBtn: "மீண்டும் எடு",
    techErrorCameraAccess:
      "கேமரா அணுகல் மறுக்கப்பட்டது அல்லது கிடைக்கவில்லை. நேரடி முகப் புகைப்படம் எடுக்க கேமரா அனுமதியை வழங்கவும்.",
    techErrorLiveFace:
      "உங்கள் அடையாளத்தைச் சரிபார்க்க நேரடி முகப் புகைப்படத்தை எடுக்கவும்.",
    techErrorMaxSkills:
      "நீங்கள் அதிகபட்சம் 5 முதன்மை திறன்களை மட்டுமே தேர்ந்தெடுக்க முடியும்.",
    techErrorInvalidImage:
      "சரியான படக் கோப்பை (JPG, PNG, அல்லது WebP) பதிவேற்றவும்.",
    techErrorPhone:
      "சரியான இலங்கை தொலைபேசி எண்ணை உள்ளிடவும் (உதா: +94 7X XXX XXXX அல்லது 07X XXX XXXX).",
    techErrorSelectSkill:
      "குறைந்தது 1 முதன்மை திறனையாவது தேர்ந்தெடுக்கவும் (அதிகபட்சம் 5).",
    techErrorDistrict: "உங்கள் முதன்மை சேவை மாவட்டத்தைத் தேர்ந்தெடுக்கவும்.",
    techErrorRate: "LKR இல் சரியான அடிப்படை மணிநேர கட்டணத்தை உள்ளிடவும்.",
    techErrorDesc:
      "உங்கள் பணி பற்றிய சுருக்கமான விளக்கத்தை உள்ளிடவும் (குறைந்தது 15 எழுத்துக்கள்).",
    techErrorNic:
      "உங்கள் தேசிய அடையாள அட்டையின் (NIC) முன் மற்றும் பின் பக்கங்களின் தெளிவான படங்களைப் பதிவேற்றவும்.",
    techDobLabel: "பிறந்த தேதி",
    techErrorDobAge:
      "தொழில்நுட்பவியலாளராகப் பதிவு செய்ய குறைந்தது 18 வயது பூர்த்தியடைந்திருக்க வேண்டும்.",
    techAddressLabel: "சேவை வழங்கும் சரியான முகவரி",
    techAddressPlaceholder: "உதா: இல. 45, காலி வீதி, தெஹிவளை",
    techErrorAddress:
      "உங்கள் சரியான சேவை முகவரியை உள்ளிடவும் (குறைந்தது 8 எழுத்துக்கள்).",

    // Dashboard Navbar & Sidebar
    dashSearchPlaceholder: "ஒரு சேவையைத் தேடுங்கள்...",
    dashProfile: "எனது சுயவிவரம்",
    dashAddresses: "சேமித்த முகவரிகள்",
    dashSettings: "கணக்கு அமைப்புகள்",
    dashLogout: "வெளியேறு",
    dashVerifiedBadge: "சரிபார்க்கப்பட்ட வீட்டு உரிமையாளர் ✓",
    sideServices: "சேவைகள்",
    sideRequests: "எனது சேவை கோரிக்கைகள்",
    sideMap: "வரைபடத்தில் தொழில்நுட்பவியலாளர்கள்",
    sideHelpTitle: "வீட்டில் உதவி தேவையா?",
    sideHelpDesc:
      "உங்களுக்கு அருகிலுள்ள சரிபார்க்கப்பட்ட தொழில்நுட்பவியலாளர்களை விரைவாகக் கண்டறியுங்கள்.",
    sideGetStarted: "தொடங்குங்கள்",

    // Notifications
    techNotifTitle: "அறிவிப்புகள்",
    techNotifMarkRead: "அனைத்தையும் படித்ததாகக் குறி",
    techNotifEmpty: "இதுவரை அறிவிப்புகள் எதுவும் இல்லை.",
    notifJustNow: "இப்போது",
    notifBookingSentTitle: "முன்பதிவு கோரிக்கை அனுப்பப்பட்டது",
    notifBookingSentMsg: "{technician} உடன் {service} கோரப்பட்டது.",
    notifBookingCancelledTitle: "முன்பதிவு ரத்து செய்யப்பட்டது",
    notifBookingCancelledMsg:
      "தொழில்நுட்பவியலாளர் {technician} உங்கள் {service} முன்பதிவை ரத்து செய்துள்ளார்.",
    notifBookingAcceptedTitle: "முன்பதிவு உறுதிப்படுத்தப்பட்டது",
    notifBookingAcceptedMsg:
      "தொழில்நுட்பவியலாளர் {technician} உங்கள் {service} முன்பதிவை உறுதிப்படுத்தியுள்ளார்.",
    notifBookingCompletedTitle: "சேவை முடிந்தது",
    notifBookingCompletedMsg:
      "தொழில்நுட்பவியலாளர் {technician} உங்கள் {service} பணியை முடித்ததாகக் குறித்துள்ளார்.",

    // Dashboard Main Content
    dashHello: "வணக்கம்",
    dashHeroSub:
      "நேரடி வரைபடத்தில் சரிபார்க்கப்பட்ட தொழில்நுட்பவியலாளர்களைக் கண்டறிந்து உடனடியாக முன்பதிவு செய்ய கீழே ஒரு சேவையைத் தேர்ந்தெடுக்கவும்.",
    dashAccountStatus: "கணக்கு நிலை: சரிபார்க்கப்பட்ட வீட்டு உரிமையாளர் ✓",
    dashTaglineLine1: "உங்கள் வீடு.",
    dashTaglineLine2: "எங்கள் முன்னுரிமை.",
    dashKpiRequests: "எனது கோரிக்கைகள்",
    dashKpiNearby: "அருகிலுள்ள தொழில்நுட்பவியலாளர்கள்",
    dashKpiQuick: "விரைவான முன்பதிவு",
    dashKpiQuickSub: "(2–3 மணிநேரம்)",
    dashKpiTrusted: "நம்பகமான மற்றும் சரிபார்க்கப்பட்ட நிபுணர்கள்",
    dashKpiTrustedSub: "பாதுகாப்பான மற்றும் நம்பகமான சேவை",
    dashRecentTitle: "உங்கள் சமீபத்திய செயல்பாடு",
    dashViewAll: "அனைத்தையும் காண்க",
    dashRecentEmpty:
      "சமீபத்திய சேவை கோரிக்கைகள் எதுவும் இல்லை. உங்கள் முதல் தொழில்நுட்பவியலாளரை முன்பதிவு செய்ய மேலே உள்ள ஒரு வகையைத் தேர்ந்தெடுக்கவும்.",
    dashServiceRequestSuffix: "சேவை கோரிக்கை",
    dashRequestedOn: "கோரப்பட்ட தேதி",
    dashStatusCompleted: "முடிந்தது",
    dashStatusPending: "நிலுவையில்",
    dashSupportTitle: "சரியான தொழில்நுட்பவியலாளரைக் கண்டறிய உதவி தேவையா?",
    dashSupportDesc: "எங்கள் ஆதரவு குழு உங்களுக்கு உதவ இங்கே உள்ளது.",
    dashContactSupport: "ஆதரவைத் தொடர்பு கொள்ளவும்",

    // Technician Dashboard
    techVerifiedBadge: "சரிபார்க்கப்பட்ட தொழில்நுட்பவியலாளர் ✓",
    techHeroSub:
      "உங்கள் பணிகளை நிர்வகிக்கவும், வருமானத்தைக் கண்காணிக்கவும், QuickBaas.lk மூலம் உங்கள் தொழிலை வளர்த்துக் கொள்ளவும்.",
    techVerifiedStatus: "நீங்கள் சரிபார்க்கப்பட்ட தொழில்நுட்பவியலாளர் ✓",
    techSideDashboard: "முகப்புப் பலகை",
    techSideMyJobs: "எனது பணிகள்",
    techSideAvailability: "கிடைக்கும் நேரம்",
    techSideEarnings: "வருமானம்",
    techSideReviews: "மதிப்புரைகள்",
    techSideSupport: "ஆதரவு",
    techSidePromoTitle: "பணிகளுக்குத் தயாரா?",
    techSidePromoDesc:
      "உடனடி முன்பதிவுகளைப் பெற உங்கள் கால அட்டவணையைப் புதுப்பித்த நிலையில் வைத்திருங்கள்.",
    techUpdateAvailability: "நேரத்தைப் புதுப்பிக்கவும்",
    techKpiTotalJobs: "மொத்த பணிகள்",
    techKpiCompletedJobs: "முடிந்த பணிகள்",
    techKpiTotalEarnings: "மொத்த வருமானம்",
    techKpiRating: "மதிப்பீடு",
    techUpcomingJobs: "வரவிருக்கும் பணிகள்",
    techStatusConfirmed: "உறுதிப்படுத்தப்பட்டது",
    techGrowTitle: "உங்கள் தொழிலை வளர்த்துக் கொள்ளுங்கள்",
    techGrowDesc:
      "QuickBaas.lk மூலம் அதிக முன்பதிவுகளைப் பெற்று உங்கள் வருமானத்தை அதிகரிக்கவும்.",
    techViewTips: "குறிப்புகளைப் பார்க்கவும்",
    techQuickActions: "விரைவான செயல்கள்",
    techManageSkills: "திறன்களை நிர்வகி",
    techViewProfile: "சுயவிவரத்தைக் காண்க",
    techAcceptJobBtn: "பணியை ஏற்கவும்",
    techOnlineStatusLabel: "நேரடி முன்பதிவு நிலை",

    // Dashboard Map, Directory & Profile Tabs
    mapShowing: "காண்பிக்கப்படுவது:",
    mapAllCategories: "அனைத்து சேவை வகைகளும்",
    mapAllCities: "அனைத்து நகரங்களும் (இலங்கை)",
    mapUseLiveGps: "எனது நேரடி GPS ஐப் பயன்படுத்தவும்",
    mapRadarSub: "நேரடி தொழில்நுட்பவியலாளர் ரேடார்",
    mapRadarTitle: "வரைபடத்தில் அருகிலுள்ள தொழில்நுட்பவியலாளர்கள்",
    mapVerifiedSub: "சரிபார்க்கப்பட்ட நிபுணர்கள்",
    mapSelectBookTitle:
      "தொழில்நுட்பவியலாளரைத் தேர்ந்தெடுத்து முன்பதிவு செய்யவும்",
    mapLoadingTechs:
      "தரவுத்தளத்திலிருந்து சரிபார்க்கப்பட்ட தொழில்நுட்பவியலாளர்கள் ஏற்றப்படுகிறார்கள்...",
    mapNoTechsFound:
      "இந்த வடிப்பானுக்கு சரிபார்க்கப்பட்ட தொழில்நுட்பவியலாளர்கள் எவரும் கிடைக்கவில்லை.",
    mapShowAllTechs: "அனைத்து தொழில்நுட்பவியலாளர்களையும் காண்பி",
    mapNicVerified: "NIC சரிபார்க்கப்பட்டது",
    mapStartingFee: "ஆரம்ப வருகை கட்டணம்",
    mapPerVisit: "/ வருகைக்கு",
    mapBookNow: "இப்போதே முன்பதிவு செய்",

    // Profile / Settings / Addresses Tabs
    profSavedAddressesTitle: "சேமித்த சேவை முகவரிகள்",
    profBackBtn: "பின்செல்",
    profFullName: "முழு பெயர்:",
    profAccountStatus: "கணக்கு நிலை:",
    profDefaultAddress: "இயல்புநிலை முகவரி:",
    profPrimaryAddressLabel: "முதன்மை சேவை முகவரி",
    profDisplayNameLabel: "காட்சிப் பெயர்",

    // Booking Modal
    modalBookTitle: "முன்பதிவு செய்:",
    modalYourName: "உங்கள் பெயர்",
    modalDescribeIssue: "பிரச்சனையை விவரிக்கவும்",
    modalIssuePlaceholder: "உதா: சமையலறை குழாயில் நீர் கசிவு...",
    modalPreferredDate: "விரும்பிய தேதி",
    modalTimeSlot: "நேர இடைவெளி",
    modalServiceAddress: "சேவை முகவரி & GPS பின்",
    modalUpdateGps: "நேரடி GPS ஐப் புதுப்பிக்கவும்",
    modalConfirming: "முன்பதிவு உறுதிப்படுத்தப்படுகிறது...",
    modalConfirmBtn: "உறுதிப்படுத்தி சேவை கோரிக்கையை அனுப்பவும்",

    // Service Category Grid (Dashboard)
    gridTitle: "அனைத்து சேவைகளையும் காண்க",
    gridSubtitle:
      "உங்களுக்கு அருகிலுள்ள சரிபார்க்கப்பட்ட தொழில்நுட்பவியலாளர்களைக் கண்டறிய ஒரு சேவை வகையைத் தேர்ந்தெடுக்கவும்.",
    gridViewAllBtn: "அனைத்து சேவைகளையும் காண்க",
    gridEmptySearch: "பொருந்தக்கூடிய சேவை வகைகள் எதுவும் இல்லை:",
    srvMasons: "மேசன்கள்",
    srvCarpenters: "தச்சர்கள்",
    srvPlumbers: "பிளம்பர்கள்",
    srvTile: "டைல்ஸ்",
    srvElectricians: "எலக்ட்ரீஷியன்கள்",
    srvPainters: "பெயிண்டர்கள்",
    srvLandscaping: "தோட்டக்கலை",
    srvStones: "கல் / மணல் / மண்",
    srvEquipment: "உபகரணங்கள் பழுதுபார்ப்பு",
    srvContractors: "ஒப்பந்தக்காரர்கள்",
    srvWelding: "வெல்டிங்",
    srvAc: "ஏசி (A/C)",
    srvProfessionals: "நிபுணர்கள்",
    srvConcrete: "கான்கிரீட் ஸ்லாப்",
    srvCushion: "குஷன் வேலைகள்",
    srvGully: "கழிவுநீர் பவுசர்",
    srvWell: "கிணறு",
    srvAluminium: "அலுமினியம்",
    srvCeiling: "சீலிங்",
    srvRentTools: "கருவிகள் வாடகைக்கு",
    srvChairWeavers: "நாற்காலி பின்னுபவர்கள்",
    srvCleaners: "சுத்தம் செய்பவர்கள்",
    srvVehicle: "வாகன பழுதுபார்ப்பு",
    srvCctv: "CCTV",
    srvCurtains: "திரைச்சீலைகள்",
    srvSolar: "சோலார் பேனல் பொருத்துதல்",
    srvMovers: "பொருட்கள் இடமாற்றம்",
    srvPest: "பூச்சி கட்டுப்பாடு",
    srvDemolishers: "வீடு இடிப்பவர்கள்",
    srvRepairsOthers: "பழுதுபார்ப்பு மற்றும் பிற",

    // Service Requests Section (Dashboard)
    reqSubTitle: "உங்கள் சேவை கோரிக்கைகள்",
    reqBookingsSuffix: "முன்பதிவுகள்",
    reqTabRequested: "கோரப்பட்டவை",
    reqTabAccepted: "ஏற்றுக்கொள்ளப்பட்டவை",
    reqTabInProgress: "நடைபெறுகின்றன",
    reqTabCompleted: "முடிந்தவை",
    reqTabCancelled: "ரத்து செய்யப்பட்டவை",
    reqEmptyPrefix: "எந்த",
    reqEmptySuffix: "சேவை கோரிக்கைகளும் இல்லை.",
    reqBrowseBtn: "சேவைகளைக் காண்க",
    reqTechnicianLabel: "தொழில்நுட்பவியலாளர்:",
    reqIssueLabel: "பிரச்சனை:",
    reqAddressLabel: "முகவரி:",
    reqEstimatedFee: "மதிப்பிடப்பட்ட கட்டணம்:",
    reqPaymentLabel: "கட்டணம்:",
    reqPaidSimulated: "செலுத்தப்பட்டது ✓",
    reqUnpaid: "செலுத்தப்படவில்லை",
    reqPayBtn: "செலுத்தவும் ரூ.",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("qb_lang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("qb_lang", language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};