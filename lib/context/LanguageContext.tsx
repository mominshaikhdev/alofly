'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface TranslationDictionary {
  [key: string]: string;
}

const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    
    logo: "AloFly",
    navStore: "Store",
    navHowItWorks: "How it Works",
    navAboutUs: "About Us",
    navBlog: "Blog",
    navHelp: "Help",
    navSignIn: "Sign In",
    navSignOut: "Sign Out",
    navDashboard: "Dashboard",
    navDestinations: "Destinations",
    navGetApp: "Get the app",
    navOurStory: "Our Story",
    navNews: "News",
    navSupport: "Support",
    navGetInTouch: "Get in Touch",
    
    
    heroTitle: "One App for",
    heroSub: "eSIM, phone numbers, international calls, SMS and messaging are now available instantly in the AloFly App.",
    heroSearchPlaceholder: "Where are you traveling to?",
    heroTrusted: "Your global eSIM just got an upgrade",
    hero5gLabel: "5G",
    fromPriceWithValue: "From ${price}",
    
    
    pickDestTitle: "Pick a vacation",
    pickDestTitleHighlight: "destination",
    pickDestSub: "Choose your destination first, then a data plan according to your needs.",
    tabPopular: "Popular countries",
    tabRegional: "Regional plans",
    fromPrice: "From",
    fromPriceDay: "from {price} / day",
    showAllDest: "Show all destinations",
    showAllCountries: "Show all countries",
    noDestFound: "No destinations match your search.",

    
    stepsTitle: "Get started in 4 simple steps",
    stepMockupTime: "9:41",
    stepJapanEsim: "Japan eSIM",
    stepPrice1: "$6.99",
    stepPrice2: "$8.99",
    stepPrice3: "$12.99",
    stepCheckoutPrice: "$8.99",
    step1Title: "1. Choose Plan",
    step1Text: "Select your travel destination and choose a high-speed data package matching your itinerary requirements.",
    step2Title: "2. Secure Checkout",
    step2Text: "Complete payments instantly using debit cards, credit cards, or your prepaid local wallet balance.",
    step3Title: "3. Scan QR Code",
    step3Text: "Scan the generated eSIM installation QR code directly from your device cellular configuration settings.",
    step4Title: "4. Stay Connected",
    step4Text: "Turn on data roaming once you touch down at your destination to immediately browse high-speed cellular networks.",

    
    faqTitle: "Got",
    faqTitleHighlight: "questions?",
    faqSub: "Find fast answers regarding network support, device activation, topups, and refund guidelines.",
    faqHelpTitle: "Need customized support?",
    faqHelpText: "Our support specialists are standing by 24/7 to resolve network setup issues.",
    faqHelpBtn: "Contact Support Desk",

    
    dashOverview: "Overview",
    dashMyEsims: "My eSIMs",
    dashWallet: "Wallet & Billing",
    dashBackToHome: "Back to Home",
    welcomeBack: "Welcome back",

    
    walletBalance: "Wallet Balance",
    activeEsims: "Active eSIMs",
    lastActivity: "Last Activity",
    dataRemaining: "Data Remaining",
    ofTotal: "out of {total} GB total",
    daysRemaining: "days remaining",
    expiresOn: "Expires on",
    viewQR: "View Setup QR Code",
    topUpData: "Top Up Data Plan",
    noEsimsFound: "No active eSIM profiles found",
    goStore: "Go to Store",
    recentTransactions: "Recent Transactions",
    packageDebit: "Data Plan Debit",
    walletDeposit: "Wallet Deposit Credit",
    addCredit: "Add Credit",
    manageSims: "Manage SIMs",
    welcomeBackUser: "Welcome back, {name}!",
    buyNewEsim: "+ Buy New eSIM",
    noRecentActivities: "No recent activities",
    noEsimsDesc: "Purchase an eSIM from our store first to activate high speed cellular connectivity on your devices.",
    noTransactions: "No transactions logs found.",
    online: "Online",
    expired: "Expired",
    activeLine: "ACTIVE LINE",
    expiredProfile: "EXPIRED PROFILE",
    walletDepositCredit: "Wallet Credit Top Up",
    dataPackagePurchase: "Data Package Purchase",

    
    simProfiles: "Your Profiles",
    simDetails: "eSIM Details",
    qrSetup: "QR Code Setup",
    manualDetails: "Manual Details",
    qrInstructions: "Scan this QR code in your device settings under Mobile/Cellular Data to configure this profile.",
    expiredSimText: "This profile has expired",
    expiredSimDesc: "Your data plan is fully consumed or has reached its validity limits. Top up or buy a new package to reactivate this eSIM line.",
    renewSimBtn: "Renew Data Plan (10GB) - $8.99",
    copied: "Copied",
    myEsimsTitle: "My eSIMs",
    myEsimsSub: "Manage and configure your active and expired profiles.",
    noEsimsTitle: "No eSIM profiles purchased yet",
    noEsimsText: "Explore destination plans on our homepage, select a package, and click purchase to register your first eSIM card.",
    explorePlans: "Explore Plans",
    esimDetailsTitle: "{country} Details",
    dataUsage: "Data Usage",
    expiryDate: "Expiry Date",
    addressSMDP: "SM-DP+ Address",
    activationCode: "Activation Code",
    copy: "Copy",

    
    addFunds: "Add Funds to Wallet",
    selectAmount: "Select Amount",
    paymentMethod: "Payment Method",
    creditCard: "Credit / Debit Card",
    paySubmitBtn: "Add {amount} Credit",
    currBalance: "Current balance",
    transactionTitle: "Transactions",
    successDeposit: "Funds added successfully! Your new balance is {balance}.",
    walletPaymentsTitle: "Wallet & Payments",
    walletPaymentsSub: "Top up credit and track your transaction history.",
    usd: "USD",

    
    benefitsTitle: "Unlock the benefits",
    benefitsTitleCont: "of eSIMs for",
    benefitsTitleHighlight: "smart travelers",
    benefitsDesc: "Travel smart with eSIM technology! Stay connected effortlessly as you explore the globe, ensuring you have mobile data wherever your journey takes you.",
    benefitsBtn: "View all destinations",
    benefitGlobalPlans: "Global data plans",
    benefitGlobalPlansDesc: "Choose a cellular data plan that fits your travel budget and needs. Alosim offers plans from 1 GB to unlimited!",
    benefitUserFriendly: "User-friendly",
    benefitUserFriendlyDesc: "Download the Alosim eSIM app, set up your eSIM, and your data plan activates automatically upon arrival.",
    benefitNoRoaming: "No roaming fees",
    benefitNoRoamingDesc: "Dodge high roaming fees with eSIM technology. Know your internet costs before you travel with Alosim!",
    benefitOneEsim: "One eSIM for travel",
    benefitOneEsimDesc: "Easily add new destinations to your Alosim eSIM – no installations required. Just recharge and connect!",
    benefitDataAlerts: "Mobile data alerts",
    benefitDataAlertsDesc: "Avoid running out of eSIM data unexpectedly – we'll alert you when you reach 80% of your plan.",

    
    whyChooseTitle: "Why",
    whyChooseTitleHighlight: "choose",
    whyChooseTitleEnd: "us",
    globalCoverage: "Global coverage",
    globalCoverageDesc: "Access networks in over 200 countries with our comprehensive eSIM solutions.",
    flexiblePlans: "Flexible plans",
    flexiblePlansDesc: "Choose from a variety of data plans tailored to your travel needs and budget.",
    instantActivation: "Instant activation",
    instantActivationDesc: "Download and activate your eSIM profile in just a few clicks, eliminating the need for physical SIMs.",
    scanToInstall: "Scan to install eSIM",
    appleInstallLink: "Apple Install Link",
    days: "days",
    plan5gb: "5 GB",
    plan10gb: "10 GB",
    plan20gb: "20 GB",
    validity30days: "30 days",
    price5gb: "$5.89",
    price10gb: "$7.89",
    price20gb: "$11.99",

    
    visaLabel: "VISA",

    
    Spain: "Spain",
    Morocco: "Morocco",
    Tunisia: "Tunisia",
    Italy: "Italy",
    Turkey: "Turkey",
    Oman: "Oman",

    
    reviewsTitle: "What our",
    reviewsTitleHighlight: "customers",
    reviewsTitleEnd: "say",
    rating4_8: "4.8 Rating",
    trustedBy: "Trusted by 10M+ travellers",

    
    reviewName1: "Mohammad",
    reviewLocation1: "From Bangladesh",
    reviewText1: "I explored several countries and the eSIM performed perfectly. I highly recommend this service!",
    reviewCountry1: "Oman",
    reviewDate1: "28th July 2027",
    reviewName2: "Sarah Jennings",
    reviewLocation2: "From United States",
    reviewText2: "Outstanding Service! 🚀 The eSIM worked seamlessly during my travels. It truly simplified my journey. Thank you!",
    reviewCountry2: "Japan",
    reviewDate2: "15th May 2027",
    reviewName3: "Alessandro Rossi",
    reviewLocation3: "From Italy",
    reviewText3: "Flawless Connectivity! 📶 I stayed connected throughout my travels without any issues. A true lifesaver for business!",
    reviewCountry3: "United Kingdom",
    reviewDate3: "02nd April 2027",
    reviewName4: "Kenji Sato",
    reviewLocation4: "From Japan",
    reviewText4: "Very easy to setup and activation was instant. Highly cost effective compared to pocket wifi rentals.",
    reviewCountry4: "France",
    reviewDate4: "11th January 2027",

    
    blogTitle: "Planning a vacation?",
    blogTitleHighlight: "We can help",
    blogDesc: "Stay informed about the newest eSIM features, updates, and travel insights. Discover how we're enhancing your connectivity experience.",
    blogBtn: "Read more blog",
    readFullArticle: "Read full article",
    blogDate1: "30 January 2027",
    blogDate2: "30 January 2027",
    blogDate3: "30 January 2027",
    blogPost1Title: "Assessing eSIM Design Efficiency",
    blogPost1Excerpt: "This section provides a comprehensive assessment of the eSIM design's effectiveness in fulfilling user needs and resolving technical limitations.",
    blogPost2Title: "User Experience Analysis of eSIM",
    blogPost2Excerpt: "In this segment, we analyze how well the current eSIM design aligns with user expectations, connectivity metrics, and travel goals.",
    blogPost3Title: "Insights on eSIM Effectiveness",
    blogPost3Excerpt: "This part evaluates the effectiveness of the existing eSIM design in meeting user demands and business targets across global telecommunications.",

    
    appDownloadTitle: "Download the app and",
    appDownloadTitleCont: "manage your Plan easily",
    appDownloadDesc: "Get affordable mobile data in 200+ countries, with no roaming fees.",
    downloadAppStore: "Download on the",
    appStore: "App Store",
    getGooglePlay: "Get it on",
    googlePlay: "Google Play",
    scanToDownload: "Scan to download",
    appMyEsims: "My eSIMs",
    appSettings: "Settings",
    appActive: "Active",
    appQueued: "Queued",
    appExpired: "Expired",
    appBelgiumEsim: "Belgium eSIM",
    appOfGbLeft: "of 8.55 GB LEFT",
    app9DaysLeft: "9 DAYS LEFT",
    appOnline: "Online",
    appSeeDetails: "See Details",
    appTopUpPlan: "Top Up Plan",
    appBangladeshEsim: "Bangladesh eSIM",

    
    faqSectionTitle: "Got questions?",
    faqSectionTitleHighlight: "We've got answers",
    faqSectionDesc: "Get quick insights on eSIM offerings and how to navigate our platform. For more help, don't hesitate to contact us!",
    faqCardTitle: "Have more questions about eSIMs?",
    faqCardDesc: "Need assistance? Our support team is ready to help via email or chat for any setup or troubleshooting questions.",
    faqCardBtn: "Explore the AloFly help center",
    faqQ1: "Do you provide a free trial of your eSIM?",
    faqA1: "Find answers to common queries about our eSIM offerings and how to navigate our platform. For further assistance, feel free to reach out to our dedicated 24/7 support team!",
    faqQ2: "How do I switch between different esim plans?",
    faqA2: "You can easily purchase a new plan or add data to your active eSIM through the AloFly dashboard. Simply log in, select your active eSIM, click \"Top Up\", and select the new package. No reinstallations required!",
    faqQ3: "Are there any fees for changing my esim plan?",
    faqA3: "No, AloFly does not charge any fees for changing or topping up plans. You only pay for the cost of the data plan you choose.",
    faqQ4: "Can I revert to my previous esim plan after switching?",
    faqA4: "Yes! If you have multiple plans active on a single eSIM profile, you can select which plan to prioritize for data usage directly from your user dashboard.",
    faqQ5: "What devices support multiple esim profiles?",
    faqA5: "Most modern smartphones (iPhone XS and newer, Google Pixel 3 and newer, Samsung Galaxy S20 and newer) support multiple eSIM profiles, though you can typically only use one data line at a time.",
    faqQ6: "How long does it take to activate a new esim plan?",
    faqA6: "Activation is near-instant. Once you purchase and install the profile using the QR code, the data plan will activate as soon as you connect to a supported local network in your destination.",

    
    stepsTitleFull: "Get started in 4 simple steps",

    
    footerCompanyDesc: "AloFly eSIM Solutions Ltd is a Jersey-registered company (No. 83472) with its office at Beacon Tower, 12 Harbour Street, St. Helier, Jersey, JE2 3QA.",
    footerQuickLinks: "Quick Links",
    footerResources: "Resources",
    footerReachUs: "Reach Us",
    footerOurStory: "Our Story",
    footerNews: "News",
    footerSupport: "Support",
    footerGetInTouch: "Get in Touch",
    footerCompatibleDevices: "Explore Compatible Devices",
    footerPilgrimagePlans: "Pilgrimage Plans",
    footerDataProtection: "Data Protection Policy",
    footerUserAgreement: "User Agreement",
    footerCopyright: "© AloFly 2026 • All rights reserved",

    
    trustBarTitle: "Global Companies, They talk about us",

    
    heroConnectedTo5g: "Connected to 5G",
    heroFastSecureWorldwide: "Fast. Secure. Worldwide.",
    heroGlobalNetworkEsim: "Global Network eSIM",

    
    stepChoosePlan: "Choose Plan",
    stepPurchase: "Purchase",
    stepInstall: "Install",
    stepConnect: "Connect",
    stepSelectPlan: "Select plan",
    stepCheckout: "Checkout",
    stepTotal: "Total",
    stepPaymentMethod: "Payment method",
    stepPaySecurely: "Pay securely",
    stepInstallEsim: "Install eSIM",
    stepScanQR: "Scan QR Code",
    stepScanDesc: "Scan using your camera to install profiles",
    stepInstalling: "Installing eSIM...",
    stepEsimStatus: "eSIM Status",
    stepEsimConnected: "eSIM Connected",
    stepEsimConnectedDesc: "Enjoy high speed data wherever you go",
    stepDataUsage: "Data Usage",
    stepPctActive: "100% Active",

    
    showingResultsFor: 'Showing results for "{query}"',
    showingResultsForAr: 'عرض نتائج البحث عن "{query}"',
    configureEsim: "Configure {country} eSIM",
    selectDataCapacity: "Select a mobile data capacity size",
    gbPlan30Days: "GB Plan • 30 Days",
    gbPlan30DaysAr: "جيجابايت • ٣٠ يومًا",
    notSignedIn: "Not Signed In",
    notSignedInAr: "لم تقم بتسجيل الدخول",
    confirmPurchase: "Confirm Purchase — ${price}",
    confirmPurchaseAr: "تأكيد الشراء — {price} $",
    insufficientBalance: "Insufficient wallet balance. Please top up in your dashboard wallet page.",
    insufficientBalanceAr: "رصيد المحفظة غير كافٍ. يرجى شحن الرصيد من صفحة المحفظة بلوحة التحكم.",
    purchaseSuccess: "eSIM Purchased Successfully!",
    purchaseSuccessAr: "تم شراء شريحة eSIM بنجاح!",
    purchaseSuccessDesc: "Your {country} eSIM is ready for configuration. Head to your dashboard to view the installation QR code and start roaming.",
    purchaseSuccessDescAr: "شريحة eSIM لـ {country} جاهزة للتهيئة. توجه إلى لوحة التحكم لعرض رمز QR للتثبيت وبدء التجوال.",
    stayOnStore: "Stay on Store",
    stayOnStoreAr: "البقاء في المتجر",

    
    loginSubtitle: "Sign in to your eSIM dashboard",
    emailLabel: "Email address",
    emailPlaceholder: "name@domain.com",
    passwordLabel: "Password",
    forgotLink: "Forgot?",
    passwordPlaceholder: "••••••••",
    signInBtn: "Sign In",
    newToAloFly: "New to AloFly?",
    createAccountLink: "Create an account",

    
    registerSubtitle: "Create your AloFly account",
    fullNameLabel: "Full name",
    fullNamePlaceholder: "John Doe",
    createAccountBtn: "Create Account",
    alreadyHaveAccount: "Already have an account?",
    signInLink: "Sign in",

    
    forgotSubtitle: "Recover your account password",
    recoverySuccess: "Account verified successfully!",
    forgotInstruction: "For offline testing, click the generated reset link below to update your password:",
    configureNewPassword: "Configure New Password",
    verifyEmailBtn: "Verify Email",
    rememberPassword: "Remember your password?",

    
    resetSubtitle: "Set your new account password",
    passwordUpdated: "Password Updated!",
    passwordUpdatedDesc: "Your password has been changed successfully. You can now log in using your new credentials.",
    resetSignInBtn: "Sign In",
    emailTarget: "Email Target:",
    newPasswordLabel: "New Password",
    confirmPasswordLabel: "Confirm Password",
    resetPasswordBtn: "Reset Password",
    backTo: "Back to",
    passwordsDoNotMatch: "Passwords do not match",

    
    contactSubtitle: "Have a question or need assistance? We are here to help.",
    messageSent: "Message Sent!",
    messageSentDesc: "Thank you for reaching out. Our team will respond within 24 hours.",
    nameLabel: "Name",
    namePlaceholder: "John Doe",
    subjectLabel: "Subject",
    subjectPlaceholder: "How can we help?",
    messageLabel: "Message",
    messagePlaceholder: "Describe your issue or question...",
    sendMessageBtn: "Send Message",
    contactInfo: "Contact Information",
    officeHours: "Office Hours",
    emergencySupport: "Emergency Support",
    emergencySupportDesc: "If you are experiencing connectivity issues at your destination, our emergency team is available 24/7.",
    mondayFriday: "Monday - Friday",
    mondayFridayHours: "9:00 AM - 6:00 PM",
    saturday: "Saturday",
    saturdayHours: "10:00 AM - 4:00 PM",
    sunday: "Sunday",
    closed: "Closed",

    
    supportSubtitle: "Find answers to common questions or get in touch with our support team.",
    emailSupport: "Email support@alofly.io",
    supportQ1: "How do I install my eSIM?",
    supportA1: "After purchasing, you will receive a QR code in your dashboard. Go to Settings > Mobile/Cellular Data > Add eSIM on your device and scan the code to install your profile.",
    supportQ2: "Which devices are compatible with eSIM?",
    supportA2: "Most modern smartphones support eSIM, including iPhone XS and newer, Google Pixel 4 and newer, Samsung Galaxy S20 and newer, and many others. Check our device compatibility page for the full list.",
    supportQ3: "When does my data plan start?",
    supportA3: "Your data plan activates as soon as you install the eSIM profile and connect to a supported network at your destination. We recommend installing before you travel.",
    supportQ4: "Can I top up my eSIM data plan?",
    supportA4: "Yes, you can purchase additional data through your dashboard. Simply select the eSIM profile and click 'Top Up Data Plan' to add more GB.",
    supportQ5: "What is your refund policy?",
    supportA5: "We offer a 14-day refund policy for unused data plans. If you have not activated your eSIM or used any data, contact our support team for a full refund.",
    supportQ6: "How do I contact support?",
    supportA6: "You can reach us 24/7 via email at support@alofly.io, through the live chat on our website, or by phone at +441534123456.",

    
    ourStorySubtitle: "We started with a simple belief — staying connected while traveling should be instant, affordable, and effortless.",
    ourMission: "Our Mission",
    ourMissionDesc: "AloFly was founded to eliminate roaming fees and physical SIM cards. We provide digital eSIM technology that lets you connect to high-speed networks in over 190 countries instantly. No contracts, no hidden fees, no physical stores — just seamless connectivity from your device.",
    foundedIn2024: "Founded in 2024",
    foundedIn2024Desc: "Born out of frustration with expensive roaming charges during international travel.",
    globalCoverageCard: "Global Coverage",
    globalCoverageCardDesc: "Partnerships with 500+ mobile operators across 190+ countries and regions.",
    oneMillionTravelers: "1M+ Travelers",
    oneMillionTravelersDesc: "Trusted by over one million travelers worldwide for reliable connectivity.",
    rating48Card: "4.8 Rating",
    rating48CardDesc: "Average customer rating across App Store, Google Play, and Trustpilot.",
    readyToStayConnected: "Ready to stay connected?",
    readyToStayConnectedDesc: "Join millions of travelers who never worry about roaming again.",

    
    newsSubtitle: "Latest updates, travel guides, and product announcements from the AloFly team.",
    readMore: "Read more",

    
    profileSidebar: "Profile",

    
    profileTitle: "Profile Settings",
    profileSubtitle: "Manage your account information and password",
    profileUpdated: "Profile updated successfully",
    accountInfo: "Account Information",
    emailCannotChanged: "Email cannot be changed",
    changePassword: "Change Password",
    currentPasswordLabel: "Current Password",
    leaveBlank: "Leave both blank if you do not want to change your password",
    saveChangesBtn: "Save Changes",

    
    selectProfileToView: "Select a profile to view details.",

    
    visaDisplay: "VISA •••• 4242",
    paypal: "PayPal",
    paypalEmail: "m***@domain.com",

    
    esimLabel: "eSIM",
    completed: "Completed",
    pending: "Pending",
    leftLabel: "Left"
  },
  ar: {
    
    logo: "ألو فلاي",
    navStore: "المتجر",
    navHowItWorks: "كيف يعمل",
    navAboutUs: "من نحن",
    navBlog: "المدونة",
    navHelp: "المساعدة",
    navSignIn: "تسجيل الدخول",
    navSignOut: "تسجيل الخروج",
    navDashboard: "لوحة التحكم",
    navDestinations: "الوجهات",
    navGetApp: "احصل على التطبيق",
    navOurStory: "قصتنا",
    navNews: "الأخبار",
    navSupport: "الدعم",
    navGetInTouch: "اتصل بنا",
    
    
    heroTitle: "تطبيق واحد لـ",
    heroSub: "أصبحت شرائح eSIM، وأرقام الهواتف، والمكالمات الدولية، ورسائل SMS والمراسلة متوفرة الآن فوراً في تطبيق ألو فلاي.",
    heroSearchPlaceholder: "إلى أين تسافر؟",
    heroTrusted: "حصلت شريحة eSIM العالمية الخاصة بك على ترقية",
    hero5gLabel: "5G",
    fromPriceWithValue: "{price} $",
    
    
    pickDestTitle: "اختر وجهة",
    pickDestTitleHighlight: "عطلتك",
    pickDestSub: "اختر وجهتك أولاً، ثم خطة البيانات حسب احتياجاتك.",
    tabPopular: "الدول الشائعة",
    tabRegional: "الخطط الإقليمية",
    fromPrice: "تبدأ من",
    fromPriceDay: "من {price} / يوم",
    showAllDest: "عرض جميع الوجهات",
    showAllCountries: "عرض جميع الدول",
    noDestFound: "لا توجد وجهات تطابق بحثك.",

    
    stepsTitle: "ابدأ في 4 خطوات بسيطة",
    stepMockupTime: "٩:٤١",
    stepJapanEsim: "اليابان eSIM",
    stepPrice1: "٦٫٩٩ $",
    stepPrice2: "٨٫٩٩ $",
    stepPrice3: "١٢٫٩٩ $",
    stepCheckoutPrice: "٨٫٩٩ $",
    step1Title: "١. اختر الخطة",
    step1Text: "حدد وجهة سفرك واختر باقة بيانات عالية السرعة مطابقة لمتطلبات خط سير رحلتك.",
    step2Title: "٢. الدفع الآمن",
    step2Text: "أكمل عمليات الدفع فورًا باستخدام بطاقات الخصم أو الائتمان أو رصيد محفظتك المحلية مسبقة الدفع.",
    step3Title: "٣. مسح رمز QR",
    step3Text: "امسح رمز QR المخصص لتثبيت شريحة eSIM مباشرة من إعدادات تكوين البيانات الخلوية لجهازك.",
    step4Title: "٤. ابق متصلاً",
    step4Text: "قم بتشغيل تجوال البيانات بمجرد وصولك إلى وجهتك لتصفح الشبكات الخلوية عالية السرعة على الفور.",

    
    faqTitle: "هل لديك",
    faqTitleHighlight: "أسئلة؟",
    faqSub: "ابحث عن إجابات سريعة بخصوص دعم الشبكة، تفعيل الجهاز، شحن الرصيد، وسياسات الاسترداد.",
    faqHelpTitle: "هل تحتاج إلى دعم مخصص؟",
    faqHelpText: "يتواجد أخصائيو الدعم لدينا على مدار الساعة طوال أيام الأسبوع لحل مشكلات إعداد الشبكة الخاصة بك.",
    faqHelpBtn: "اتصل بمكتب الدعم",

    
    dashOverview: "نظرة عامة",
    dashMyEsims: "شرائح eSIM الخاصة بي",
    dashWallet: "المحفظة والفواتير",
    dashBackToHome: "العودة للرئيسية",
    welcomeBack: "مرحبًا بعودتك",

    
    walletBalance: "رصيد المحفظة",
    activeEsims: "الشرائح النشطة",
    lastActivity: "النشاط الأخير",
    dataRemaining: "البيانات المتبقية",
    ofTotal: "من إجمالي {total} جيجابايت",
    daysRemaining: "أيام متبقية",
    expiresOn: "تنتهي الصلاحية في",
    viewQR: "عرض رمز QR للإعداد",
    topUpData: "ترقية باقة البيانات",
    noEsimsFound: "لم يتم العثور على شرائح eSIM نشطة",
    goStore: "انتقل إلى المتجر",
    recentTransactions: "المعاملات الأخيرة",
    packageDebit: "خصم باقة البيانات",
    walletDeposit: "شحن رصيد المحفظة",
    addCredit: "إضافة رصيد",
    manageSims: "إدارة الشرائح",
    welcomeBackUser: "مرحبًا بعودتك، {name}!",
    buyNewEsim: "+ شراء eSIM جديدة",
    noRecentActivities: "لا توجد أنشطة مؤخراً",
    noEsimsDesc: "قم بشراء شريحة eSIM من متجرنا أولاً لتفعيل الاتصال الخلوي عالي السرعة على أجهزتك.",
    noTransactions: "لم يتم العثور على سجلات معاملات.",
    online: "نشط",
    expired: "منتهي",
    activeLine: "خط نشط",
    expiredProfile: "ملف منتهي الصلاحية",
    walletDepositCredit: "شحن رصيد المحفظة",
    dataPackagePurchase: "شراء باقة بيانات",

    
    simProfiles: "ملفاتك التعريفية",
    simDetails: "تفاصيل eSIM",
    qrSetup: "إعداد رمز QR",
    manualDetails: "التفاصيل اليدوية",
    qrInstructions: "امسح رمز QR هذا في إعدادات جهازك ضمن البيانات الخلوية لتكوين هذا الملف التعريفي.",
    expiredSimText: "انتهت صلاحية هذا الملف التعريفي",
    expiredSimDesc: "باقة البيانات الخاصة بك مستهلكة بالكامل أو وصلت إلى حدود صلاحيتها. اشحن الرصيد أو اشترِ باقة جديدة لتفعيل هذه الشريحة مجددًا.",
    renewSimBtn: "تجديد باقة البيانات (10 جيجابايت) - 8.99 $",
    copied: "تم النسخ",
    myEsimsTitle: "شرائح eSIM الخاصة بي",
    myEsimsSub: "إدارة وتكوين ملفات التعريف النشطة والمنتهية الصلاحية الخاصة بك.",
    noEsimsTitle: "لم يتم شراء أي باقات eSIM بعد",
    noEsimsText: "استكشف خطط الوجهات على صفحتنا الرئيسية، وحدد باقة، وانقر على شراء لتسجيل أول بطاقة eSIM الخاصة بك.",
    explorePlans: "استكشف الخطط",
    esimDetailsTitle: "تفاصيل {country}",
    dataUsage: "استخدام البيانات",
    expiryDate: "تاريخ الانتهاء",
    addressSMDP: "عنوان SM-DP+",
    activationCode: "رمز التفعيل",
    copy: "نسخ",

    
    addFunds: "إضافة أموال للمحفظة",
    selectAmount: "حدد المبلغ",
    paymentMethod: "طريقة الدفع",
    creditCard: "بطاقة الائتمان / الخصم",
    paySubmitBtn: "إضافة رصيد {amount} $",
    currBalance: "الرصيد الحالي",
    transactionTitle: "المعاملات",
    successDeposit: "تمت إضافة الأموال بنجاح! رصيدك الجديد هو {balance} $.",
    walletPaymentsTitle: "المحفظة والمدفوعات",
    walletPaymentsSub: "شحن الرصيد وتتبع سجل المعاملات الخاص بك.",
    usd: "دولار أمريكي",

    
    benefitsTitle: "أطلق العنان لمزايا",
    benefitsTitleCont: "شرائح eSIM",
    benefitsTitleHighlight: "للمسافرين الأذكياء",
    benefitsDesc: "سافر بذكاء مع تقنية eSIM! ابق على اتصال بسهولة أثناء استكشافك للعالم، مع ضمان توفر البيانات أينما تأخذك رحلتك.",
    benefitsBtn: "عرض جميع الوجهات",
    benefitGlobalPlans: "باقات عالمية",
    benefitGlobalPlansDesc: "اختر باقة بيانات تناسب ميزانية سفرك واحتياجاتك. تقدم ألوسيم باقات من 1 جيجابايت إلى غير محدود!",
    benefitUserFriendly: "سهل الاستخدام",
    benefitUserFriendlyDesc: "حمّل تطبيق eSIM من ألوسيم، قم بإعداد شريحة eSIM الخاصة بك، وتتفعل باقة البيانات تلقائياً عند الوصول.",
    benefitNoRoaming: "بدون رسوم تجوال",
    benefitNoRoamingDesc: "تجنب رسوم التجوال المرتفعة مع تقنية eSIM. اعرف تكاليف الإنترنت قبل سفرك مع ألوسيم!",
    benefitOneEsim: "شريحة eSIM واحدة للسفر",
    benefitOneEsimDesc: "أضف وجهات جديدة بسهولة إلى شريحة eSIM من ألوسيم – بدون الحاجة إلى تثبيت. فقط اشحن واتصل!",
    benefitDataAlerts: "تنبيهات البيانات",
    benefitDataAlertsDesc: "تجنب نفاد بيانات eSIM بشكل غير متوقع – سننبهك عند وصولك إلى 80% من باقاتك.",

    
    whyChooseTitle: "لماذا",
    whyChooseTitleHighlight: "يختارون",
    whyChooseTitleEnd: "نحن؟",
    globalCoverage: "تغطية عالمية",
    globalCoverageDesc: "وصول إلى الشبكات في أكثر من 200 دولة مع حلول eSIM الشاملة.",
    flexiblePlans: "باقات مرنة",
    flexiblePlansDesc: "اختر من بين مجموعة متنوعة من باقات البيانات المصممة خصيصاً لتناسب احتياجات سفرك وميزانيتك.",
    instantActivation: "تفعيل فوري",
    instantActivationDesc: "حمّل وفعّل ملف تعريف eSIM الخاص بك في بضع نقرات فقط، مما يلغي الحاجة إلى شرائح SIM الفعلية.",
    scanToInstall: "امسح لتثبيت eSIM",
    appleInstallLink: "رابط تثبيت Apple",
    days: "أيام",
    plan5gb: "5 جيجابايت",
    plan10gb: "10 جيجابايت",
    plan20gb: "20 جيجابايت",
    validity30days: "30 يوماً",
    price5gb: "$5.89",
    price10gb: "$7.89",
    price20gb: "$11.99",

    
    visaLabel: "VISA",
    Spain: "إسبانيا",
    Morocco: "المغرب",
    Tunisia: "تونس",
    Italy: "إيطاليا",
    Turkey: "تركيا",
    Oman: "عمان",

    
    reviewsTitle: "ماذا يقول",
    reviewsTitleHighlight: "عملاؤنا",
    reviewsTitleEnd: "؟",
    rating4_8: "تقييم 4.8",
    trustedBy: "موثوق من أكثر من 10 ملايين مسافر",

    
    reviewName1: "محمد",
    reviewLocation1: "من بنغلاديش",
    reviewText1: "استكشفت عدة دول وكان أداء eSIM ممتازاً. أوصي بشدة بهذه الخدمة!",
    reviewCountry1: "عمان",
    reviewDate1: "٢٨ يوليو ٢٠٢٧",
    reviewName2: "سارة جينينغز",
    reviewLocation2: "من الولايات المتحدة",
    reviewText2: "خدمة ممتازة! 🚀 عملت eSIM بسلاسة أثناء سفري. لقد بسّطت رحلتي حقاً. شكراً لكم!",
    reviewCountry2: "اليابان",
    reviewDate2: "١٥ مايو ٢٠٢٧",
    reviewName3: "أليساندرو روسي",
    reviewLocation3: "من إيطاليا",
    reviewText3: "اتصال لا تشوبه شائبة! 📶 بقيت متصلاً طوال رحلاتي دون أي مشاكل. منقذ حقيقي للأعمال!",
    reviewCountry3: "المملكة المتحدة",
    reviewDate3: "٢ أبريل ٢٠٢٧",
    reviewName4: "كينجي ساتو",
    reviewLocation4: "من اليابان",
    reviewText4: "سهل جداً في الإعداد والتفعيل كان فورياً. فعال من حيث التكلفة مقارنة بتأجير واي فاي المحمول.",
    reviewCountry4: "فرنسا",
    reviewDate4: "١١ يناير ٢٠٢٧",

    
    blogTitle: "تخطط لعطلة؟",
    blogTitleHighlight: "نحن هنا للمساعدة",
    blogDesc: "ابق على اطلاع بأحدث ميزات eSIM والتحديثات ونصائح السفر. اكتشف كيف نعزز تجربة الاتصال الخاصة بك.",
    blogBtn: "اقرأ المزيد من المقالات",
    readFullArticle: "اقرأ المقال كاملاً",
    blogDate1: "٣٠ يناير ٢٠٢٧",
    blogDate2: "٣٠ يناير ٢٠٢٧",
    blogDate3: "٣٠ يناير ٢٠٢٧",
    blogPost1Title: "تقييم كفاءة تصميم eSIM",
    blogPost1Excerpt: "يقدم هذا القسم تقييماً شاملاً لفعالية تصميم eSIM في تلبية احتياجات المستخدمين وحل القيود التقنية.",
    blogPost2Title: "تحليل تجربة المستخدم لـ eSIM",
    blogPost2Excerpt: "في هذا الجزء، نحلل مدى توافق تصميم eSIM الحالي مع توقعات المستخدمين ومقاييس الاتصال وأهداف السفر.",
    blogPost3Title: "رؤى حول فعالية eSIM",
    blogPost3Excerpt: "يقيم هذا الجزء فعالية تصميم eSIM الحالي في تلبية متطلبات المستخدمين وأهداف الأعمال عبر الاتصالات العالمية.",

    
    appDownloadTitle: "حمّل التطبيق",
    appDownloadTitleCont: "وادِر باقتك بسهولة",
    appDownloadDesc: "احصل على بيانات الجوال بأسعار معقولة في أكثر من 200 دولة، بدون رسوم تجوال.",
    downloadAppStore: "حمّل من",
    appStore: "آب ستور",
    getGooglePlay: "احصل عليه من",
    googlePlay: "جوجل بلاي",
    scanToDownload: "امسح للتحميل",
    appMyEsims: "شرائح eSIM الخاصة بي",
    appSettings: "الإعدادات",
    appActive: "نشط",
    appQueued: "قيد الانتظار",
    appExpired: "منتهي",
    appBelgiumEsim: "بلجيكا eSIM",
    appOfGbLeft: "من أصل 8.55 جيجابايت متبقي",
    app9DaysLeft: "9 أيام متبقية",
    appOnline: "متصل",
    appSeeDetails: "عرض التفاصيل",
    appTopUpPlan: "ترقية الباقة",
    appBangladeshEsim: "بنغلاديش eSIM",

    
    faqSectionTitle: "هل لديك",
    faqSectionTitleHighlight: "أسئلة؟ لدينا إجابات",
    faqSectionDesc: "احصل على رؤى سريعة حول عروض eSIM وكيفية استخدام منصتنا. للمزيد من المساعدة، لا تتردد في الاتصال بنا!",
    faqCardTitle: "هل لديك المزيد من الأسئلة حول eSIM؟",
    faqCardDesc: "هل تحتاج إلى مساعدة؟ فريق الدعم لدينا مستعد للمساعدة عبر البريد الإلكتروني أو الدردشة لأي استفسارات حول الإعداد أو استكشاف الأخطاء.",
    faqCardBtn: "استكشف مركز مساعدة ألو فلاي",
    faqQ1: "هل تقدمون نسخة تجريبية مجانية لـ eSIM؟",
    faqA1: "ابحث عن إجابات للاستفسارات الشائعة حول عروض eSIM وكيفية استخدام منصتنا. للمزيد من المساعدة، لا تتردد في التواصل مع فريق الدعم المخصص لدينا على مدار الساعة!",
    faqQ2: "كيف يمكنني التبديل بين خطط eSIM المختلفة؟",
    faqA2: "يمكنك بسهولة شراء خطة جديدة أو إضافة بيانات إلى شريحة eSIM النشطة من خلال لوحة تحكم ألو فلاي. ببساطة سجل الدخول، اختر شريحة eSIM النشطة، انقر على \"شحن رصيد\"، واختر الباقة الجديدة. لا حاجة لإعادة التثبيت!",
    faqQ3: "هل توجد رسوم لتغيير خطة eSIM الخاصة بي؟",
    faqA3: "لا، لا تفرض ألو فلاي أي رسوم على تغيير أو شحن الخطط. أنت تدفع فقط تكلفة باقة البيانات التي تختارها.",
    faqQ4: "هل يمكنني العودة إلى خطة eSIM السابقة بعد التبديل؟",
    faqA4: "نعم! إذا كان لديك عدة خطط نشطة على ملف تعريف eSIM واحد، يمكنك اختيار الخطة التي تريد منحها الأولوية لاستخدام البيانات مباشرة من لوحة تحكم المستخدم.",
    faqQ5: "ما الأجهزة التي تدعم ملفات تعريف eSIM المتعددة؟",
    faqA5: "تدعم معظم الهواتف الذكية الحديثة (iPhone XS والأحدث، Google Pixel 3 والأحدث، Samsung Galaxy S20 والأحدث) ملفات تعريف eSIM المتعددة، ولكن يمكن عادةً استخدام خط بيانات واحد فقط في كل مرة.",
    faqQ6: "كم من الوقت يستغرق تفعيل خطة eSIM جديدة؟",
    faqA6: "التفعيل فوري تقريباً. بمجرد شراء الخطة وتثبيت الملف التعريفي باستخدام رمز QR، سيتم تفعيل خطة البيانات فور اتصالك بشبكة محلية مدعومة في وجهتك.",

    
    stepsTitleFull: "ابدأ في 4 خطوات بسيطة",

    
    footerCompanyDesc: "شركة ألو فلاي لحلول eSIM مسجلة في جيرسي (رقم 83472) ومقرها في برج بيكون، 12 هاربور ستريت، سانت هيلير، جيرسي، JE2 3QA.",
    footerQuickLinks: "روابط سريعة",
    footerResources: "الموارد",
    footerReachUs: "تواصل معنا",
    footerOurStory: "قصتنا",
    footerNews: "الأخبار",
    footerSupport: "الدعم",
    footerGetInTouch: "اتصل بنا",
    footerCompatibleDevices: "استكشف الأجهزة المتوافقة",
    footerPilgrimagePlans: "باقات الحج والعمرة",
    footerDataProtection: "سياسة حماية البيانات",
    footerUserAgreement: "اتفاقية المستخدم",
    footerCopyright: "© ألو فلاي 2026 • جميع الحقوق محفوظة",

    
    trustBarTitle: "شركات عالمية تتحدث عنا",

    
    heroConnectedTo5g: "متصل بشبكة 5G",
    heroFastSecureWorldwide: "سريع. آمن. عالمي.",
    heroGlobalNetworkEsim: "شبكة eSIM عالمية",

    
    stepChoosePlan: "اختر الخطة",
    stepPurchase: "شراء",
    stepInstall: "تثبيت",
    stepConnect: "اتصال",
    stepSelectPlan: "اختر الخطة",
    stepCheckout: "الدفع",
    stepTotal: "الإجمالي",
    stepPaymentMethod: "طريقة الدفع",
    stepPaySecurely: "ادفع بأمان",
    stepInstallEsim: "تثبيت eSIM",
    stepScanQR: "امسح رمز QR",
    stepScanDesc: "امسح باستخدام الكاميرا لتثبيت الملفات التعريفية",
    stepInstalling: "جاري تثبيت eSIM...",
    stepEsimStatus: "حالة eSIM",
    stepEsimConnected: "تم اتصال eSIM",
    stepEsimConnectedDesc: "استمتع ببيانات عالية السرعة أينما تذهب",
    stepDataUsage: "استخدام البيانات",
    stepPctActive: "100% نشط",

    
    showingResultsFor: 'Showing results for "{query}"',
    showingResultsForAr: 'عرض نتائج البحث عن "{query}"',
    configureEsim: "تهيئة شريحة eSIM لـ {country}",
    selectDataCapacity: "حدد سعة باقة البيانات الخلوية",
    gbPlan30Days: "جيجابايت • ٣٠ يومًا",
    gbPlan30DaysAr: "جيجابايت • ٣٠ يومًا",
    notSignedIn: "لم تقم بتسجيل الدخول",
    notSignedInAr: "لم تقم بتسجيل الدخول",
    confirmPurchase: "Confirm Purchase — {price} $",
    confirmPurchaseAr: "تأكيد الشراء — {price} $",
    insufficientBalance: "رصيد المحفظة غير كافٍ. يرجى شحن الرصيد من صفحة المحفظة بلوحة التحكم.",
    insufficientBalanceAr: "رصيد المحفظة غير كافٍ. يرجى شحن الرصيد من صفحة المحفظة بلوحة التحكم.",
    purchaseSuccess: "تم شراء شريحة eSIM بنجاح!",
    purchaseSuccessAr: "تم شراء شريحة eSIM بنجاح!",
    purchaseSuccessDesc: "شريحة eSIM لـ {country} جاهزة للتهيئة. توجه إلى لوحة التحكم لعرض رمز QR للتثبيت وبدء التجوال.",
    purchaseSuccessDescAr: "شريحة eSIM لـ {country} جاهزة للتهيئة. توجه إلى لوحة التحكم لعرض رمز QR للتثبيت وبدء التجوال.",
    stayOnStore: "البقاء في المتجر",
    stayOnStoreAr: "البقاء في المتجر",

    
    loginSubtitle: "تسجيل الدخول إلى لوحة تحكم eSIM",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "name@domain.com",
    passwordLabel: "كلمة المرور",
    forgotLink: "نسيت؟",
    passwordPlaceholder: "••••••••",
    signInBtn: "تسجيل الدخول",
    newToAloFly: "جديد في ألو فلاي؟",
    createAccountLink: "إنشاء حساب",

    
    registerSubtitle: "إنشاء حساب ألو فلاي",
    fullNameLabel: "الاسم الكامل",
    fullNamePlaceholder: " John Doe",
    createAccountBtn: "إنشاء حساب",
    alreadyHaveAccount: "هل لديك حساب بالفعل؟",
    signInLink: "تسجيل الدخول",

    
    forgotSubtitle: "استعادة كلمة مرور حسابك",
    recoverySuccess: "تم التحقق من الحساب بنجاح!",
    forgotInstruction: "للاختبار، انقر على رابط إعادة تعيين كلمة المرور أدناه لتحديث كلمة المرور:",
    configureNewPassword: "تكوين كلمة مرور جديدة",
    verifyEmailBtn: "التحقق من البريد الإلكتروني",
    rememberPassword: "تذكرت كلمة المرور؟",

    
    resetSubtitle: "تعيين كلمة مرور جديدة لحسابك",
    passwordUpdated: "تم تحديث كلمة المرور!",
    passwordUpdatedDesc: "تم تغيير كلمة المرور بنجاح. يمكنك الآن تسجيل الدخول باستخدام بيانات الاعتماد الجديدة.",
    resetSignInBtn: "تسجيل الدخول",
    emailTarget: "البريد الإلكتروني المستهدف:",
    newPasswordLabel: "كلمة المرور الجديدة",
    confirmPasswordLabel: "تأكيد كلمة المرور",
    resetPasswordBtn: "إعادة تعيين كلمة المرور",
    backTo: "العودة إلى",
    passwordsDoNotMatch: "كلمتا المرور غير متطابقتين",

    
    contactSubtitle: "هل لديك سؤال أو تحتاج إلى مساعدة؟ نحن هنا للمساعدة.",
    messageSent: "تم إرسال الرسالة!",
    messageSentDesc: "شكراً لتواصلك معنا. سيقوم فريقنا بالرد خلال 24 ساعة.",
    nameLabel: "الاسم",
    namePlaceholder: " John Doe",
    subjectLabel: "الموضوع",
    subjectPlaceholder: "كيف يمكننا المساعدة؟",
    messageLabel: "الرسالة",
    messagePlaceholder: "صف مشكلتك أو سؤالك...",
    sendMessageBtn: "إرسال الرسالة",
    contactInfo: "معلومات الاتصال",
    officeHours: "ساعات العمل",
    emergencySupport: "الدعم الطارئ",
    emergencySupportDesc: "إذا كنت تواجه مشاكل في الاتصال في وجهتك، فريق الطوارئ لدينا متاح 24/7.",
    mondayFriday: "الإثنين - الجمعة",
    mondayFridayHours: "٩:٠٠ صباحاً - ٦:٠٠ مساءً",
    saturday: "السبت",
    saturdayHours: "١٠:٠٠ صباحاً - ٤:٠٠ مساءً",
    sunday: "الأحد",
    closed: "مغلق",

    
    supportSubtitle: "ابحث عن إجابات للأسئلة الشائعة أو تواصل مع فريق الدعم لدينا.",
    emailSupport: "support@alofly.io",
    supportQ1: "كيف أقوم بتثبيت شريحة eSIM الخاصة بي؟",
    supportA1: "بعد الشراء، ستتلقى رمز QR في لوحة التحكم. اذهب إلى الإعدادات > البيانات الخلوية > إضافة eSIM على جهازك وامسح الرمز لتثبيت ملف التعريف الخاص بك.",
    supportQ2: "ما الأجهزة المتوافقة مع eSIM؟",
    supportA2: "معظم الهواتف الذكية الحديثة تدعم eSIM، بما في ذلك iPhone XS والأحدث، Google Pixel 4 والأحدث، Samsung Galaxy S20 والأحدث، والعديد غيرها. تحقق من صفحة توافق الأجهزة للحصول على القائمة الكاملة.",
    supportQ3: "متى تبدأ باقة البيانات الخاصة بي؟",
    supportA3: "يتم تفعيل باقة البيانات الخاصة بك فور تثبيت ملف تعريف eSIM والاتصال بشبكة مدعومة في وجهتك. نوصي بالتثبيت قبل السفر.",
    supportQ4: "هل يمكنني شحن رصيد باقة eSIM الخاصة بي؟",
    supportA4: "نعم، يمكنك شراء بيانات إضافية من خلال لوحة التحكم. ببساطة اختر ملف تعريف eSIM وانقر على 'ترقية باقة البيانات' لإضافة المزيد من الجيجابايت.",
    supportQ5: "ما هي سياسة الاسترداد؟",
    supportA5: "نقدم سياسة استرداد لمدة 14 يوماً لباقات البيانات غير المستخدمة. إذا لم تقم بتفعيل شريحة eSIM أو استخدام أي بيانات، اتصل بفريق الدعم لدينا لاسترداد كامل المبلغ.",
    supportQ6: "كيف أتواصل مع الدعم؟",
    supportA6: "يمكنك التواصل معنا على مدار 24/7 عبر البريد الإلكتروني على support@alofly.io، من خلال الدردشة المباشرة على موقعنا، أو عبر الهاتف على +441534123456.",

    
    ourStorySubtitle: "بدأنا باعتقاد بسيط — البقاء على اتصال أثناء السفر يجب أن يكون فورياً، ميسور التكلفة، وسهلاً.",
    ourMission: "مهمتنا",
    ourMissionDesc: "تأسست ألو فلاي للقضاء على رسوم التجوال وبطاقات SIM الفعلية. نوفر تقنية eSIM الرقمية التي تتيح لك الاتصال بشبكات عالية السرعة في أكثر من 190 دولة فوراً. لا عقود، لا رسوم مخفية، لا متاجر فعلية — فقط اتصال سلس من جهازك.",
    foundedIn2024: "تأسست في 2024",
    foundedIn2024Desc: "ولدت من الإحباط من رسوم التجوال الباهظة أثناء السفر الدولي.",
    globalCoverageCard: "تغطية عالمية",
    globalCoverageCardDesc: "شراكات مع أكثر من 500 مشغل جوال في أكثر من 190 دولة ومنطقة.",
    oneMillionTravelers: "أكثر من مليون مسافر",
    oneMillionTravelersDesc: "موثوق من أكثر من مليون مسافر حول العالم للاتصال الموثوق.",
    rating48Card: "تقييم 4.8",
    rating48CardDesc: "متوسط تقييم العملاء عبر آب ستور وجوجل بلاي وترستبايلوت.",
    readyToStayConnected: "مستعد للبقاء على اتصال؟",
    readyToStayConnectedDesc: "انضم إلى ملايين المسافرين الذين لا يقلقون أبداً بشأن التجوال.",

    
    newsSubtitle: "آخر التحديثات وأدلة السفر وإعلانات المنتجات من فريق ألو فلاي.",
    readMore: "اقرأ المزيد",

    
    profileSidebar: "الملف الشخصي",

    
    profileTitle: "الملف الشخصي",
    profileSubtitle: "إدارة معلومات حسابك وكلمة المرور",
    profileUpdated: "تم تحديث الملف الشخصي بنجاح",
    accountInfo: "معلومات الحساب",
    emailCannotChanged: "لا يمكن تغيير البريد الإلكتروني",
    changePassword: "تغيير كلمة المرور",
    currentPasswordLabel: "كلمة المرور الحالية",
    leaveBlank: "اتركهما فارغين إذا كنت لا ترغب في تغيير كلمة المرور",
    saveChangesBtn: "حفظ التغييرات",

    
    selectProfileToView: "حدد ملفًا تعريفيًا لعرض التفاصيل.",

    
    visaDisplay: "VISA •••• 4242",
    paypal: "PayPal",
    paypalEmail: "m***@domain.com",

    
    esimLabel: "eSIM",
    completed: "مكتمل",
    pending: "قيد الانتظار",
    leftLabel: "متبقي"
  }
};

interface LanguageContextType {
  language: Language;
  dir: 'ltr' | 'rtl';
  t: (key: string, replacements?: Record<string, string | number>) => string;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  
  useEffect(() => {
    const savedLang = localStorage.getItem('alofly_lang') as Language;
    if (savedLang === 'en' || savedLang === 'ar') {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('alofly_lang', lang);
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
    
    
    if (dir === 'rtl') {
      root.classList.add('rtl');
    } else {
      root.classList.remove('rtl');
    }
  }, [language, dir]);

  const t = (key: string, replacements?: Record<string, string | number>): string => {
    let text = TRANSLATIONS[language][key] || TRANSLATIONS['en'][key] || key;
    if (replacements) {
      Object.entries(replacements).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, String(v));
      });
    }
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, dir, t, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
