import type { L } from "@/lib/i18n";

export type Status = "available" | "coming" | "planned";
export type Category = "lifestyle" | "delivery" | "business" | "health" | "community";

/** Change a status here and every page updates. Use "available" only once a service really is. */
export const statusLabel: Record<Status, L> = {
  available: { en: "Available", bn: "চালু আছে" },
  coming: { en: "Coming Soon", bn: "শীঘ্রই আসছে" },
  planned: { en: "Planned", bn: "পরিকল্পনায়" },
};

export const categories: Record<Category, L> = {
  lifestyle: { en: "Lifestyle", bn: "জীবনযাপন" },
  delivery: { en: "Delivery", bn: "ডেলিভারি" },
  business: { en: "Business", bn: "ব্যবসা" },
  health: { en: "Healthcare", bn: "স্বাস্থ্য" },
  community: { en: "Community", bn: "কমিউনিটি" },
};

export type Service = {
  slug: string;
  icon: string;
  status: Status;
  categories: Category[];
  name: L;
  short: L;
  /** Capabilities being designed. They are plans, not live features. */
  plan: L[];
  note?: L;
};

const s = (
  slug: string, icon: string, status: Status, cats: Category[],
  name: [string, string], short: [string, string], plan: [string, string][],
): Service => ({
  slug, icon, status, categories: cats,
  name: { en: name[0], bn: name[1] },
  short: { en: short[0], bn: short[1] },
  plan: plan.map(([en, bn]) => ({ en, bn })),
});

export const services: Service[] = [
  s("ride", "bike", "coming", ["lifestyle"], ["Ride & Transportation", "রাইড ও যাতায়াত"], ["Connect passengers with transportation solutions.", "যাত্রীদের যাতায়াতের ব্যবস্থার সাথে যুক্ত করা।"],
    [["Ride requests", "রাইড অনুরোধ"], ["Fare estimates", "ভাড়ার আনুমানিক হিসাব"], ["Driver verification", "চালক যাচাই"], ["Trip history", "যাত্রার ইতিহাস"]]),
  s("food", "utensils", "coming", ["delivery", "lifestyle"], ["Food Delivery", "খাবার ডেলিভারি"], ["Discover and order food from restaurants and food businesses.", "রেস্টুরেন্ট ও খাবারের ব্যবসা থেকে খাবার খুঁজে অর্ডার।"],
    [["Restaurant listings", "রেস্টুরেন্টের তালিকা"], ["Menus and ordering", "মেনু ও অর্ডার"], ["Order status", "অর্ডারের অবস্থা"], ["Restaurant panel", "রেস্টুরেন্ট প্যানেল"]]),
  { ...s("courier", "package", "coming", ["delivery", "business"], ["Parcel & Courier", "পার্সেল ও কুরিয়ার"], ["Send, receive, and manage parcel delivery services.", "পার্সেল পাঠানো, গ্রহণ ও পরিচালনা।"],
    [["Parcel booking", "পার্সেল বুকিং"], ["Sender and receiver information", "প্রেরক ও প্রাপকের তথ্য"], ["Pickup and delivery management", "পিকআপ ও ডেলিভারি ব্যবস্থাপনা"], ["Parcel tracking", "পার্সেল ট্র্যাকিং"], ["Delivery status updates", "ডেলিভারির অবস্থা জানানো"], ["Delivery partner management", "ডেলিভারি পার্টনার ব্যবস্থাপনা"], ["Merchant support", "মার্চেন্ট সহায়তা"], ["Delivery management dashboard", "ডেলিভারি ড্যাশবোর্ড"]]),
    note: { en: "Initial development module", bn: "প্রথম নির্মাণাধীন মডিউল" } },
  s("shop", "shopping-bag", "coming", ["business", "lifestyle"], ["Online Shopping & E-commerce", "অনলাইন শপিং ও ই-কমার্স"], ["Explore products and connect customers with online sellers.", "পণ্য খোঁজা আর অনলাইন বিক্রেতার সাথে ক্রেতার সংযোগ।"],
    [["Seller stores", "বিক্রেতার দোকান"], ["Product catalogue", "পণ্যের তালিকা"], ["Orders and returns", "অর্ডার ও ফেরত"], ["Ratings and reviews", "রেটিং ও রিভিউ"]]),
  s("home-service", "wrench", "coming", ["lifestyle"], ["Home Services", "হোম সার্ভিস"], ["Connect customers with professionals for everyday household services.", "ঘরের কাজের জন্য গ্রাহকের সাথে পেশাদারদের সংযোগ।"],
    [["Service booking", "সার্ভিস বুকিং"], ["Professional profiles", "পেশাদারদের প্রোফাইল"], ["Schedule selection", "সময় বেছে নেওয়া"], ["Job ratings", "কাজের রেটিং"]]),
  s("agriculture", "wheat", "planned", ["business", "community"], ["Agriculture & Fisheries", "কৃষি ও মৎস্য"], ["Connect farmers, fisheries, buyers, and agricultural businesses.", "কৃষক, মৎস্যচাষি, ক্রেতা ও কৃষি ব্যবসার সংযোগ।"],
    [["Produce listings", "ফসল ও মাছের তালিকা"], ["Buyer connections", "ক্রেতার সাথে সংযোগ"], ["Input ordering", "কৃষি উপকরণ অর্ডার"], ["Transport coordination", "পরিবহন সমন্বয়"]]),
  s("worker", "hard-hat", "coming", ["community", "business"], ["Worker & Labour Marketplace", "শ্রমিক ও কর্মী মার্কেটপ্লেস"], ["Connect employers with workers and job opportunities.", "নিয়োগদাতার সাথে কর্মী ও কাজের সুযোগের সংযোগ।"],
    [["Worker profiles", "কর্মীর প্রোফাইল"], ["Daily and contract work", "দৈনিক ও চুক্তিভিত্তিক কাজ"], ["Work requests", "কাজের অনুরোধ"], ["Work history", "কাজের ইতিহাস"]]),
  s("livestock", "bird", "planned", ["business", "community"], ["Livestock, Poultry & Birds", "গবাদিপশু, পোলট্রি ও পাখি"], ["Create opportunities for livestock, poultry, and bird-related businesses and marketplaces.", "পশু, পোলট্রি ও পাখি-সংশ্লিষ্ট ব্যবসা ও বাজারের সুযোগ।"],
    [["Marketplace listings", "বাজারের বিজ্ঞাপন"], ["Health information", "স্বাস্থ্যের তথ্য"], ["Veterinary connections", "পশু চিকিৎসকের সংযোগ"], ["Feed and supplies", "খাদ্য ও সরঞ্জাম"]]),
  s("medicine", "pill", "planned", ["health", "delivery"], ["Medicine Delivery", "ওষুধ ডেলিভারি"], ["Make medicine ordering and delivery more accessible.", "ওষুধ অর্ডার ও ডেলিভারি আরও সহজলভ্য করা।"],
    [["Prescription upload", "প্রেসক্রিপশন আপলোড"], ["Pharmacy connections", "ফার্মেসির সংযোগ"], ["Order status", "অর্ডারের অবস্থা"], ["Refill reminders", "রিফিল মনে করানো"]]),
  s("doctor", "stethoscope", "planned", ["health"], ["Doctor & Healthcare", "ডাক্তার ও স্বাস্থ্যসেবা"], ["Connect people with healthcare services and professionals.", "স্বাস্থ্যসেবা ও চিকিৎসকের সাথে মানুষের সংযোগ।"],
    [["Doctor discovery", "ডাক্তার খোঁজা"], ["Appointment booking", "অ্যাপয়েন্টমেন্ট বুকিং"], ["Remote consultation", "দূর থেকে পরামর্শ"], ["Diagnostic requests", "ডায়াগনস্টিক অনুরোধ"]]),
  s("hotel", "bed", "planned", ["lifestyle"], ["Hotel & Tourism", "হোটেল ও পর্যটন"], ["Discover hotels, travel services, and tourism opportunities.", "হোটেল, ভ্রমণসেবা ও পর্যটনের সুযোগ খোঁজা।"],
    [["Hotel discovery", "হোটেল খোঁজা"], ["Room booking", "রুম বুকিং"], ["Tour packages", "ট্যুর প্যাকেজ"], ["Operator listings", "অপারেটরের তালিকা"]]),
  s("grocery", "shopping-basket", "coming", ["delivery", "lifestyle"], ["Grocery & Market Delivery", "বাজার ও মুদি ডেলিভারি"], ["Bring everyday groceries and market essentials closer to customers.", "প্রতিদিনের বাজার ও দরকারি জিনিস গ্রাহকের কাছে পৌঁছানো।"],
    [["Local shop listings", "এলাকার দোকান"], ["Saved shopping lists", "সেভ করা বাজারের তালিকা"], ["Order scheduling", "সময় ঠিক করে অর্ডার"], ["Delivery status", "ডেলিভারির অবস্থা"]]),
  s("matrimonial", "heart-handshake", "planned", ["community"], ["Matrimonial Services", "ম্যাট্রিমোনিয়াল"], ["Provide a platform for matrimonial connections.", "বিয়ের সম্বন্ধের জন্য একটি প্ল্যাটফর্ম।"],
    [["Profile creation", "প্রোফাইল তৈরি"], ["Identity verification", "পরিচয় যাচাই"], ["Privacy controls", "গোপনীয়তার নিয়ন্ত্রণ"], ["Family participation", "পরিবারের অংশগ্রহণ"]]),
  s("jobs", "briefcase", "planned", ["community", "business"], ["Job Marketplace", "চাকরি মার্কেটপ্লেস"], ["Connect job seekers with employers and employment opportunities.", "চাকরিপ্রার্থীর সাথে নিয়োগদাতার সংযোগ।"],
    [["Job listings", "চাকরির বিজ্ঞাপন"], ["Candidate profiles", "প্রার্থীর প্রোফাইল"], ["Applications", "আবেদন"], ["Employer panel", "নিয়োগদাতার প্যানেল"]]),
  s("future", "blocks", "planned", ["business", "community"], ["Future Services", "ভবিষ্যতের সেবা"], ["A scalable modular framework for introducing additional services.", "নতুন সেবা যোগ করার জন্য সম্প্রসারণযোগ্য মডিউল কাঠামো।"],
    [["Modular service design", "মডিউলভিত্তিক সেবা"], ["Shared platform core", "অভিন্ন প্ল্যাটফর্ম ভিত্তি"], ["API integration", "API সংযোগ"], ["Partner-led modules", "পার্টনার পরিচালিত মডিউল"]]),
];
