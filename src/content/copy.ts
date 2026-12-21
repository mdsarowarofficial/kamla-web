/** All page text, English and Bangla. */
const l = (en: string, bn: string) => ({ en, bn });
type Pair = ReturnType<typeof l>;
const card = (t: Pair, d: Pair) => ({ t, d });

export const nav = [
  { href: "/#home", id: "home", label: l("Home", "হোম") },
  { href: "/#services", id: "services", label: l("Our Services", "আমাদের সেবা") },
  { href: "/#how", id: "how", label: l("How It Works", "যেভাবে কাজ করে") },
  { href: "/#business", id: "business", label: l("For Business", "ব্যবসার জন্য") },
  { href: "/#about", id: "about", label: l("About KAMLA", "KAMLA সম্পর্কে") },
  { href: "/contact", id: "contact", label: l("Contact", "যোগাযোগ") },
];

export const ui = {
  skip: l("Skip to content", "মূল অংশে যান"),
  join: l("Join KAMLA", "KAMLA-তে যোগ দিন"),
  contact: l("Contact Our Team", "আমাদের টিমের সাথে কথা বলুন"),
  explore: l("Explore", "বিস্তারিত"),
  exploreServices: l("Explore Our Services", "আমাদের সেবা দেখুন"),
  all: l("All Services", "সব সেবা"),
  menuOpen: l("Open menu", "মেনু খুলুন"),
  menuClose: l("Close menu", "মেনু বন্ধ করুন"),
  demo: l("Demo data", "নমুনা তথ্য"),
};

export const hero = {
  status: l("Core platform foundation: In Development", "মূল প্ল্যাটফর্ম: নির্মাণাধীন"),
  title1: l("Everything You Need.", "আপনার যা প্রয়োজন।"),
  title2: l("One Connected Platform.", "একটি সংযুক্ত প্ল্যাটফর্মে।"),
  text: l(
    "KAMLA is building a smarter digital ecosystem that connects people, businesses, and service providers through one unified platform — making everyday services more accessible, convenient, and connected across Bangladesh.",
    "KAMLA এমন একটি ডিজিটাল ইকোসিস্টেম তৈরি করছে যা মানুষ, ব্যবসা ও সেবাদাতাকে একটি প্ল্যাটফর্মে যুক্ত করবে, যাতে বাংলাদেশে প্রতিদিনের সেবা আরও সহজ ও হাতের নাগালে আসে।",
  ),
  visual: l("KAMLA connecting courier, transport, food, shopping, health, home services, agriculture and payments", "কুরিয়ার, যাতায়াত, খাবার, কেনাকাটা, স্বাস্থ্য, হোম সার্ভিস, কৃষি ও পেমেন্টকে যুক্ত করছে KAMLA"),
  payments: l("Digital Payments", "ডিজিটাল পেমেন্ট"),
};

export const intro = {
  title: l("More Than a Service. A Connected Ecosystem.", "শুধু একটি সেবা নয়, একটি সংযুক্ত ইকোসিস্টেম।"),
  text: l("From everyday convenience to business opportunities, KAMLA aims to bring essential services together under one intelligent digital platform.", "দৈনন্দিন সুবিধা থেকে ব্যবসার সুযোগ, জরুরি সেবাগুলোকে একটি বুদ্ধিদীপ্ত প্ল্যাটফর্মে আনাই KAMLA-র লক্ষ্য।"),
  cards: [
    card(l("For Customers", "গ্রাহকদের জন্য"), l("Access multiple everyday services through one connected platform.", "একটি প্ল্যাটফর্ম থেকেই দৈনন্দিন নানা সেবা।")),
    card(l("For Businesses", "ব্যবসার জন্য"), l("Reach more customers, manage operations, and grow digitally.", "আরও গ্রাহকের কাছে পৌঁছান, কাজ পরিচালনা করুন, ডিজিটালভাবে বড় হোন।")),
    card(l("For Service Providers", "সেবাদাতাদের জন্য"), l("Connect with opportunities, manage service activities, and build income opportunities.", "সুযোগের সাথে যুক্ত হোন, কাজ পরিচালনা করুন, আয়ের পথ তৈরি করুন।")),
  ],
};

export const servicesCopy = {
  title: l("One Ecosystem. 15 Service Possibilities.", "একটি ইকোসিস্টেম, ১৫টি সেবার সম্ভাবনা।"),
  text: l("Explore the growing range of services KAMLA is bringing together.", "KAMLA যে সেবাগুলো একসাথে আনছে সেগুলো দেখুন।"),
  note: l("No service is open to the public yet. Each card shows its current stage.", "এখনো কোনো সেবা জনসাধারণের জন্য চালু হয়নি। প্রতিটা কার্ডে বর্তমান ধাপ লেখা আছে।"),
};

export const how = {
  title: l("Simple Connections. Smarter Experiences.", "সহজ সংযোগ, উন্নত অভিজ্ঞতা।"),
  note: l("This is the intended flow. Specific processes may differ between service modules.", "এটি পরিকল্পিত ধাপ। সেবাভেদে প্রক্রিয়া আলাদা হতে পারে।"),
  steps: [
    card(l("Explore", "খুঁজুন"), l("Discover the services available through KAMLA.", "KAMLA-র সেবাগুলো দেখে নিন।")),
    card(l("Connect", "যুক্ত হোন"), l("Find the right service, provider, or business.", "সঠিক সেবা, সেবাদাতা বা ব্যবসা বেছে নিন।")),
    card(l("Book or Order", "বুক বা অর্ডার করুন"), l("Submit a request, booking, or order.", "অনুরোধ, বুকিং বা অর্ডার পাঠান।")),
    card(l("Complete", "সম্পন্ন করুন"), l("Track and complete your service experience.", "অগ্রগতি দেখুন ও সেবা সম্পন্ন করুন।")),
  ],
};

export const courier = {
  title: l("Moving Things Forward, One Delivery at a Time.", "একেকটি ডেলিভারিতে এগিয়ে চলা।"),
  text: l("Discover a smarter approach to parcel delivery with KAMLA's growing courier ecosystem.", "KAMLA-র গড়ে ওঠা কুরিয়ার ব্যবস্থায় পার্সেল ডেলিভারির নতুন ভাবনা দেখুন।"),
  planned: l("Planned capabilities", "পরিকল্পিত সুবিধা"),
  cta: l("Discover Courier Services", "কুরিয়ার সেবা দেখুন"),
  caption: l("Concept mockup with demo data. Not live tracking.", "নমুনা তথ্যসহ ধারণামূলক নকশা। এটি লাইভ ট্র্যাকিং নয়।"),
  dashboard: l("Delivery dashboard", "ডেলিভারি ড্যাশবোর্ড"),
  parcel: l("Parcel", "পার্সেল"),
  area: l("Destination", "গন্তব্য"),
  state: l("Status", "অবস্থা"),
  stages: [l("Booked", "বুকড"), l("Picked up", "সংগৃহীত"), l("In transit", "পথে"), l("Delivered", "পৌঁছেছে")],
};

export const core = {
  title: l("One Powerful Foundation. Multiple Possibilities.", "একটি শক্ত ভিত্তি, অনেক সম্ভাবনা।"),
  text: l("KAMLA is being designed around a reusable shared core, so each service module can build on the same foundation. These capabilities are in design and development, not yet operational.", "KAMLA একটি পুনঃব্যবহারযোগ্য অভিন্ন ভিত্তির ওপর নকশা করা হচ্ছে, যাতে প্রতিটি সেবা একই কাঠামো ব্যবহার করে। এই সক্ষমতাগুলো নকশা ও নির্মাণ পর্যায়ে, এখনো চালু নয়।"),
  modules: l("Service modules", "সেবা মডিউল"),
  center: l("KAMLA Shared Core", "KAMLA অভিন্ন ভিত্তি"),
  items: [
    l("Authentication & User Management", "অথেনটিকেশন ও ইউজার ব্যবস্থাপনা"), l("Role-Based Access Control (RBAC)", "ভূমিকাভিত্তিক প্রবেশাধিকার (RBAC)"), l("Identity Verification (KYC)", "পরিচয় যাচাই (KYC)"), l("Wallet & Ledger System", "ওয়ালেট ও লেজার"), l("Payment Management", "পেমেন্ট ব্যবস্থাপনা"), l("Commission Management", "কমিশন ব্যবস্থাপনা"), l("Notification System", "নোটিফিকেশন"),
    l("Location & Geolocation", "লোকেশন"), l("Search & Discovery", "সার্চ ও অনুসন্ধান"), l("Booking & Order Management", "বুকিং ও অর্ডার"), l("CRM", "CRM"), l("Analytics & Reporting", "অ্যানালিটিক্স ও রিপোর্ট"), l("Audit Logs & Security", "অডিট লগ ও নিরাপত্তা"), l("API Integration", "API সংযোগ"),
  ],
};

export const everyone = {
  title: l("An Ecosystem Designed for Everyone.", "সবার জন্য নকশা করা ইকোসিস্টেম।"),
  cards: [
    { t: l("Customers", "গ্রাহক"), d: l("Access everyday services from one connected platform.", "একটি প্ল্যাটফর্ম থেকে দৈনন্দিন সেবা।"), cta: l("See services", "সেবা দেখুন"), href: "/#services" },
    { t: l("Merchants & Businesses", "মার্চেন্ট ও ব্যবসা"), d: l("Grow your business and connect with more customers.", "ব্যবসা বাড়ান, আরও গ্রাহকের সাথে যুক্ত হোন।"), cta: l("Business partnership", "ব্যবসায়িক অংশীদারিত্ব"), href: "/contact?topic=business" },
    { t: l("Service Providers", "সেবাদাতা"), d: l("Discover opportunities and manage service activities.", "সুযোগ খুঁজুন, কাজ পরিচালনা করুন।"), cta: l("Join as a provider", "সেবাদাতা হিসেবে যোগ দিন"), href: "/contact?topic=provider" },
    { t: l("Delivery & Workforce Partners", "ডেলিভারি ও কর্মী পার্টনার"), d: l("Connect with service opportunities and participate in the growing ecosystem.", "কাজের সুযোগে যুক্ত হয়ে ইকোসিস্টেমের অংশ হোন।"), cta: l("Register interest", "আগ্রহ জানান"), href: "/contact?topic=delivery" },
  ],
};

export const why = {
  title: l("Why Build With KAMLA?", "কেন KAMLA-র সাথে?"),
  items: [
    card(l("Multiple Services, One Ecosystem", "নানা সেবা, এক ইকোসিস্টেম"), l("Different services designed to work side by side.", "আলাদা সেবা পাশাপাশি কাজ করার জন্য নকশা।")),
    card(l("Unified User Experience", "অভিন্ন অভিজ্ঞতা"), l("One account and a familiar way of doing things.", "একটি অ্যাকাউন্ট আর পরিচিত ব্যবহারপদ্ধতি।")),
    card(l("Scalable Architecture", "সম্প্রসারণযোগ্য কাঠামো"), l("A shared core that new modules can plug into.", "নতুন মডিউল যুক্ত করার মতো অভিন্ন ভিত্তি।")),
    card(l("Connected Opportunities", "সংযুক্ত ব্যবসার সুযোগ"), l("Merchants, providers and customers in one network.", "মার্চেন্ট, সেবাদাতা ও গ্রাহক এক নেটওয়ার্কে।")),
    card(l("Digital Accessibility", "সহজ ডিজিটাল সেবা"), l("Clear language and light pages for everyday phones.", "সহজ ভাষা আর সাধারণ ফোনেও হালকা পেজ।")),
    card(l("Designed for Bangladesh", "বাংলাদেশের জন্য"), l("Bangla and English, built around local needs.", "বাংলা ও ইংরেজি, স্থানীয় প্রয়োজন মাথায় রেখে।")),
    card(l("Future-Ready Modules", "ভবিষ্যৎ-প্রস্তুত মডিউল"), l("Services can be introduced one at a time.", "একটি একটি করে সেবা চালু করা যাবে।")),
  ],
};

export const vision = {
  title: l("Building a More Connected Bangladesh.", "আরও সংযুক্ত এক বাংলাদেশ গড়া।"),
  p1: l("We believe everyday services should be easier to access, businesses should have more opportunities to grow, and technology should bring people closer together.", "আমরা বিশ্বাস করি প্রতিদিনের সেবা আরও সহজে পাওয়া উচিত, ব্যবসার বেড়ে ওঠার সুযোগ বাড়া উচিত, আর প্রযুক্তির উচিত মানুষকে কাছে আনা।"),
  p2: l("KAMLA is working toward a connected digital ecosystem where different services, people, and opportunities come together in one place.", "KAMLA এমন একটি ডিজিটাল ইকোসিস্টেমের দিকে কাজ করছে যেখানে সেবা, মানুষ আর সুযোগ এক জায়গায় মেলে।"),
};

export const business = {
  title: l("Grow With KAMLA.", "KAMLA-র সাথে বড় হোন।"),
  text: l("Whether you are a business owner, merchant, service provider, or organization, KAMLA aims to create opportunities through a connected digital platform.", "ব্যবসায়ী, মার্চেন্ট, সেবাদাতা বা প্রতিষ্ঠান, সবার জন্য সুযোগ তৈরি করাই KAMLA-র লক্ষ্য।"),
  cta: l("Partner With KAMLA", "KAMLA-র পার্টনার হোন"),
  cards: [
    { t: l("Become a Business Partner", "বিজনেস পার্টনার হোন"), d: l("For shops, restaurants, pharmacies and online sellers.", "দোকান, রেস্টুরেন্ট, ফার্মেসি ও অনলাইন বিক্রেতার জন্য।"), href: "/contact?topic=business" },
    { t: l("Join as a Service Provider", "সেবাদাতা হিসেবে যোগ দিন"), d: l("For professionals, technicians, riders and workers.", "পেশাজীবী, টেকনিশিয়ান, রাইডার ও কর্মীদের জন্য।"), href: "/contact?topic=provider" },
    { t: l("Explore Partnership Opportunities", "অংশীদারিত্বের সুযোগ"), d: l("For organizations and technology collaborators.", "প্রতিষ্ঠান ও প্রযুক্তি সহযোগীদের জন্য।"), href: "/contact?topic=partnership" },
  ],
};

export const faqTitle = l("Frequently Asked Questions", "সচরাচর জিজ্ঞাসা");
const q = (qEn: string, qBn: string, aEn: string, aBn: string) => ({ q: l(qEn, qBn), a: l(aEn, aBn) });
export const faqs = [
  q("What is KAMLA?", "KAMLA কী?", "KAMLA is a multi-service digital ecosystem being built in Bangladesh to connect people, businesses and service providers on one platform.", "KAMLA বাংলাদেশে তৈরি হতে থাকা একটি বহু-সেবার ডিজিটাল ইকোসিস্টেম, যা মানুষ, ব্যবসা ও সেবাদাতাকে এক প্ল্যাটফর্মে যুক্ত করবে।"),
  q("Is KAMLA a courier company or a multi-service platform?", "KAMLA কি কুরিয়ার কোম্পানি, নাকি বহু-সেবার প্ল্যাটফর্ম?", "A multi-service platform. Parcel & Courier is simply the first module in development.", "বহু-সেবার প্ল্যাটফর্ম। পার্সেল ও কুরিয়ার কেবল প্রথম নির্মাণাধীন মডিউল।"),
  q("What services will KAMLA provide?", "KAMLA কী কী সেবা দেবে?", "Fifteen modules are on the roadmap, from transport, food and courier to healthcare, agriculture, jobs and room for future services.", "যাতায়াত, খাবার, কুরিয়ার থেকে স্বাস্থ্য, কৃষি, চাকরি ও ভবিষ্যতের সেবা পর্যন্ত ১৫টি মডিউল পরিকল্পনায় আছে।"),
  q("Are all services currently available?", "সব সেবা কি এখন চালু?", "No. None is open to the public yet. Each service is labelled Coming Soon or Planned.", "না। এখনো কোনোটি জনসাধারণের জন্য চালু হয়নি। প্রতিটি সেবায় ‘শীঘ্রই আসছে’ বা ‘পরিকল্পনায়’ লেখা আছে।"),
  q("How can I join KAMLA?", "কীভাবে KAMLA-তে যোগ দেব?", "Use the Join KAMLA page. It tells you whether registration of interest is open.", "‘KAMLA-তে যোগ দিন’ পেজে যান। আগ্রহ জানানো চালু আছে কিনা সেখানে দেখবেন।"),
  q("Can businesses partner with KAMLA?", "ব্যবসা কি KAMLA-র পার্টনার হতে পারে?", "Yes, partnership interest is welcome. Choose Business partnership on the contact page.", "হ্যাঁ, অংশীদারিত্বে আগ্রহ স্বাগত। যোগাযোগ পেজে ‘ব্যবসায়িক অংশীদারিত্ব’ বেছে নিন।"),
  q("How can I become a service provider?", "কীভাবে সেবাদাতা হব?", "Register interest as a service provider. Requirements will be published before onboarding begins.", "সেবাদাতা হিসেবে আগ্রহ জানান। অন্তর্ভুক্তি শুরুর আগে শর্তগুলো জানানো হবে।"),
  q("Is KAMLA available across Bangladesh?", "KAMLA কি সারা বাংলাদেশে আছে?", "Not yet. No service coverage has been announced.", "এখনো না। কোনো সেবার এলাকা ঘোষণা করা হয়নি।"),
  q("How does KAMLA protect user information?", "KAMLA ব্যবহারকারীর তথ্য কীভাবে সুরক্ষিত রাখে?", "This website has no accounts or payments. It only receives what you choose to send in the contact form. Access control, verification and audit logs are planned parts of the platform.", "এই ওয়েবসাইটে অ্যাকাউন্ট বা পেমেন্ট নেই। যোগাযোগ ফর্মে আপনি যা পাঠান শুধু সেটুকুই পাওয়া যায়। প্রবেশাধিকার নিয়ন্ত্রণ, যাচাই ও অডিট লগ প্ল্যাটফর্মের পরিকল্পিত অংশ।"),
  q("When will new services launch?", "নতুন সেবা কবে চালু হবে?", "No launch dates have been announced. Statuses on this site will be updated as development progresses.", "কোনো তারিখ ঘোষণা করা হয়নি। কাজ এগোলে এই সাইটে অবস্থা হালনাগাদ করা হবে।"),
];

export const finalCta = {
  title: l("Be Part of Something Bigger.", "বড় কিছুর অংশ হোন।"),
  text: l("The future of connected everyday services is taking shape. Join KAMLA and be part of the journey.", "সংযুক্ত দৈনন্দিন সেবার ভবিষ্যৎ গড়ে উঠছে। এই যাত্রায় KAMLA-র সঙ্গী হোন।"),
};

export const footer = {
  about: l("A multi-service digital ecosystem being built for people, businesses and communities in Bangladesh.", "বাংলাদেশের মানুষ, ব্যবসা ও কমিউনিটির জন্য তৈরি হতে থাকা বহু-সেবার ডিজিটাল ইকোসিস্টেম।"),
  explore: l("Explore", "ঘুরে দেখুন"),
  services: l("Services", "সেবা"),
  connect: l("Connect", "যোগাযোগ"),
  business: l("Business Partnership", "ব্যবসায়িক অংশীদারিত্ব"),
  partner: l("Become a Partner", "পার্টনার হোন"),
  support: l("Support", "সহায়তা"),
  privacy: l("Privacy Policy", "গোপনীয়তা নীতি"),
  terms: l("Terms & Conditions", "শর্তাবলি"),
  cookies: l("Cookie Policy", "কুকি নীতি"),
};

export const contactCopy = {
  title: l("Join KAMLA or talk to our team", "KAMLA-তে যোগ দিন বা টিমের সাথে কথা বলুন"),
  text: l("Tell us how you would like to take part.", "কীভাবে যুক্ত হতে চান জানান।"),
  closedTitle: l("Registration is not open yet", "নিবন্ধন এখনো শুরু হয়নি"),
  closedText: l("We are not collecting submissions at the moment. Please check back soon.", "এই মুহূর্তে কোনো আবেদন নেওয়া হচ্ছে না। কিছুদিন পর আবার দেখুন।"),
  topic: l("I am interested in", "আমার আগ্রহ"),
  name: l("Your name", "আপনার নাম"),
  reach: l("Mobile number or email", "মোবাইল নম্বর বা ইমেইল"),
  message: l("Message", "বার্তা"),
  send: l("Send", "পাঠান"),
  sending: l("Sending…", "পাঠানো হচ্ছে…"),
  done: l("Thank you. Your message has been sent.", "ধন্যবাদ। আপনার বার্তা পাঠানো হয়েছে।"),
  fail: l("Your message could not be sent. Please try again.", "বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন।"),
  consent: l("Your details are used only to reply to you.", "আপনার তথ্য শুধু উত্তর দেওয়ার কাজে ব্যবহার হবে।"),
};

export const topics = {
  general: l("General question", "সাধারণ প্রশ্ন"),
  customer: l("Using KAMLA services", "KAMLA-র সেবা ব্যবহার"),
  business: l("Business partnership", "ব্যবসায়িক অংশীদারিত্ব"),
  provider: l("Becoming a service provider", "সেবাদাতা হওয়া"),
  delivery: l("Delivery or workforce partner", "ডেলিভারি বা কর্মী পার্টনার"),
  partnership: l("Partnership opportunities", "অন্যান্য অংশীদারিত্ব"),
  support: l("Support", "সহায়তা"),
};

export const svcPage = {
  crumbHome: l("Home", "হোম"),
  crumbServices: l("Services", "সেবা"),
  concept: l("Concept preview", "ধারণার নমুনা"),
  conceptNote: l("Illustration of planned capabilities. Not a live product.", "পরিকল্পিত সুবিধার চিত্র। এটি চালু পণ্য নয়।"),
  overview: l("About this module", "এই মডিউল সম্পর্কে"),
  overviewNote: l("This service is not open yet. Everything on this page describes what is being planned.", "এই সেবা এখনো চালু হয়নি। এই পেজে যা আছে সবই পরিকল্পনা।"),
  availableNote: l("This service is open.", "এই সেবা চালু আছে।"),
  who: l("Who it is for", "কাদের জন্য"),
  capabilities: l("Planned capabilities", "পরিকল্পিত সুবিধা"),
  capabilitiesText: l("What the module is being designed to do.", "মডিউলটি যা করার জন্য নকশা করা হচ্ছে।"),
  stage: l("Where it stands", "বর্তমান ধাপ"),
  stages: [
    { t: l("Planned", "পরিকল্পনায়"), d: l("Scoped as part of the KAMLA roadmap.", "KAMLA-র রোডম্যাপে অন্তর্ভুক্ত।") },
    { t: l("Coming Soon", "শীঘ্রই আসছে"), d: l("Being designed and built.", "নকশা ও নির্মাণ চলছে।") },
    { t: l("Available", "চালু"), d: l("Open to users.", "ব্যবহারকারীদের জন্য উন্মুক্ত।") },
  ],
  foundation: l("Built on the shared core", "অভিন্ন ভিত্তির ওপর নির্মিত"),
  foundationText: l("Capabilities this module would reuse from the KAMLA foundation. They are in design and development.", "KAMLA-র ভিত্তি থেকে এই মডিউল যে সক্ষমতাগুলো ব্যবহার করবে। এগুলো নকশা ও নির্মাণ পর্যায়ে।"),
  seeCore: l("See the shared core", "অভিন্ন ভিত্তি দেখুন"),
  flow: l("Planned courier flow", "পরিকল্পিত কুরিয়ার প্রক্রিয়া"),
  flowText: l("A concept of how a parcel would move through the platform.", "পার্সেল প্ল্যাটফর্মে কীভাবে এগোবে তার ধারণা।"),
  flowSteps: [
    { t: l("Book", "বুকিং"), d: l("Sender and receiver details are entered.", "প্রেরক ও প্রাপকের তথ্য দেওয়া হয়।") },
    { t: l("Pickup", "পিকআপ"), d: l("A delivery partner collects the parcel.", "ডেলিভারি পার্টনার পার্সেল সংগ্রহ করেন।") },
    { t: l("In transit", "পথে"), d: l("Status updates follow the parcel.", "অবস্থার হালনাগাদ পার্সেলকে অনুসরণ করে।") },
    { t: l("Delivered", "পৌঁছানো"), d: l("Delivery is completed and recorded.", "ডেলিভারি সম্পন্ন ও রেকর্ড হয়।") },
  ],
  faqTitle: l("Questions about this service", "এই সেবা নিয়ে প্রশ্ন"),
  related: l("More from KAMLA", "KAMLA-র আরও সেবা"),
  prev: l("Previous", "আগেরটি"),
  next: l("Next", "পরেরটি"),
  ctaTitle: l("Want to hear when it opens?", "চালু হলে জানতে চান?"),
  ctaText: l("Register your interest and tell us how you would like to take part.", "আগ্রহ জানান এবং কীভাবে যুক্ত হতে চান লিখুন।"),
  interest: l("Register your interest", "আগ্রহ জানান"),
  backAll: l("All services", "সব সেবা"),
  faq: (name: Pair, status: "available" | "coming" | "planned") => [
    {
      q: l("Is it available now?", "এটি কি এখন চালু?"),
      a: status === "available"
        ? l("Yes, this service is open.", "হ্যাঁ, এই সেবা চালু আছে।")
        : l(`No. ${name.en} is not open to the public yet and no launch date has been announced.`, `না। ${name.bn} এখনো জনসাধারণের জন্য চালু হয়নি এবং কোনো তারিখ ঘোষণা করা হয়নি।`),
    },
    {
      q: l("How can I take part?", "কীভাবে যুক্ত হতে পারি?"),
      a: l("Use the contact page to register your interest as a customer, business or provider. If it shows that registration is not open, please check back later.", "যোগাযোগ পেজে গ্রাহক, ব্যবসা বা সেবাদাতা হিসেবে আগ্রহ জানান। নিবন্ধন বন্ধ দেখালে পরে আবার দেখুন।"),
    },
    {
      q: l("Will it work with other KAMLA services?", "এটি কি KAMLA-র অন্য সেবার সাথে কাজ করবে?"),
      a: l("That is the design goal: every module builds on the same shared core, so accounts and tools can be reused across services.", "এটাই নকশার লক্ষ্য: প্রতিটি মডিউল একই অভিন্ন ভিত্তির ওপর তৈরি, তাই অ্যাকাউন্ট ও টুল একাধিক সেবায় ব্যবহার করা যাবে।"),
    },
  ],
};
