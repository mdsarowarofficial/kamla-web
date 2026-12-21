import type { L } from "@/lib/i18n";

/**
 * Longer text for each service page.
 * `core` lists which shared-core capabilities the module would use (indexes into copy.core.items).
 * Everything here describes intent, not live features.
 */
type Detail = { long: L; who: L[]; core: number[] };

const l = (en: string, bn: string): L => ({ en, bn });
const d = (long: [string, string], who: [string, string][], core: number[]): Detail => ({
  long: l(...long),
  who: who.map(([en, bn]) => l(en, bn)),
  core,
});

export const details: Record<string, Detail> = {
  ride: d(
    ["The Ride module is intended to connect passengers with drivers and transport providers through one request flow, with clear fare information and a record of each trip.", "রাইড মডিউলের লক্ষ্য একটি অনুরোধ-প্রক্রিয়ায় যাত্রী ও চালক বা পরিবহন সেবাদাতাকে যুক্ত করা, যেখানে ভাড়ার তথ্য স্পষ্ট থাকবে এবং প্রতিটি যাত্রার রেকর্ড থাকবে।"],
    [["Passengers", "যাত্রী"], ["Drivers and vehicle owners", "চালক ও যানবাহনের মালিক"], ["Transport businesses", "পরিবহন ব্যবসা"]], [0, 2, 7, 9, 3, 4, 6]),
  food: d(
    ["The Food Delivery module is being planned to bring restaurants and food businesses onto the platform, so customers can browse, order and follow an order until it arrives.", "খাবার ডেলিভারি মডিউলে রেস্টুরেন্ট ও খাবারের ব্যবসাকে প্ল্যাটফর্মে আনার পরিকল্পনা, যাতে গ্রাহক খুঁজে অর্ডার দিতে ও পৌঁছানো পর্যন্ত অনুসরণ করতে পারেন।"],
    [["Customers", "গ্রাহক"], ["Restaurants and home kitchens", "রেস্টুরেন্ট ও হোম কিচেন"], ["Delivery partners", "ডেলিভারি পার্টনার"]], [0, 8, 7, 9, 4, 6, 11]),
  courier: d(
    ["Parcel & Courier is the first module in development. It is designed to let senders book a parcel, let delivery partners handle pickup and delivery, and let everyone follow the parcel's status.", "পার্সেল ও কুরিয়ার প্রথম নির্মাণাধীন মডিউল। এর নকশায় প্রেরক পার্সেল বুক করবেন, ডেলিভারি পার্টনার পিকআপ ও ডেলিভারি করবেন, এবং সবাই পার্সেলের অবস্থা দেখতে পারবেন।"],
    [["Senders and receivers", "প্রেরক ও প্রাপক"], ["Merchants", "মার্চেন্ট"], ["Delivery partners", "ডেলিভারি পার্টনার"]], [0, 1, 7, 9, 6, 3, 11, 13]),
  shop: d(
    ["The shopping module is planned as a marketplace where online sellers present products and customers order from them, with order handling built on the shared platform.", "শপিং মডিউল এমন একটি মার্কেটপ্লেস হিসেবে পরিকল্পিত যেখানে অনলাইন বিক্রেতা পণ্য দেখাবেন এবং ক্রেতা অর্ডার করবেন, আর অর্ডার ব্যবস্থাপনা অভিন্ন প্ল্যাটফর্মে হবে।"],
    [["Shoppers", "ক্রেতা"], ["Online sellers", "অনলাইন বিক্রেতা"], ["Brands and producers", "ব্র্যান্ড ও উৎপাদক"]], [0, 8, 9, 4, 5, 10, 11]),
  "home-service": d(
    ["Home Services is intended to help households find professionals for everyday jobs such as repairs and cleaning, book a time, and keep a record of the work.", "হোম সার্ভিসের লক্ষ্য মেরামত বা পরিষ্কারের মতো দৈনন্দিন কাজের জন্য পেশাদার খুঁজে পেতে, সময় ঠিক করতে এবং কাজের রেকর্ড রাখতে সাহায্য করা।"],
    [["Households", "পরিবার"], ["Technicians and cleaners", "টেকনিশিয়ান ও পরিচ্ছন্নতাকর্মী"], ["Service companies", "সার্ভিস কোম্পানি"]], [0, 2, 8, 9, 6, 4]),
  agriculture: d(
    ["This module is planned to connect farmers and fisheries with buyers and agricultural businesses, and to bring supplies and transport coordination into the same network.", "এই মডিউলে কৃষক ও মৎস্যচাষিকে ক্রেতা ও কৃষি ব্যবসার সাথে যুক্ত করা এবং উপকরণ ও পরিবহন সমন্বয় একই নেটওয়ার্কে আনার পরিকল্পনা।"],
    [["Farmers and fish farmers", "কৃষক ও মৎস্যচাষি"], ["Wholesalers and buyers", "পাইকার ও ক্রেতা"], ["Input suppliers", "উপকরণ সরবরাহকারী"]], [0, 2, 8, 7, 3, 13]),
  worker: d(
    ["The Worker & Labour Marketplace is intended to make it easier for employers to find workers for short or longer tasks, and for workers to find work and build a record.", "শ্রমিক ও কর্মী মার্কেটপ্লেসের লক্ষ্য নিয়োগদাতার জন্য স্বল্প বা দীর্ঘ কাজে কর্মী পাওয়া এবং কর্মীর জন্য কাজ ও কাজের রেকর্ড পাওয়া সহজ করা।"],
    [["Employers and contractors", "নিয়োগদাতা ও ঠিকাদার"], ["Skilled and general workers", "দক্ষ ও সাধারণ কর্মী"], ["Households", "পরিবার"]], [0, 2, 1, 8, 9, 3]),
  livestock: d(
    ["This module is planned to give livestock, poultry and bird businesses a place to list what they sell, share health information and reach buyers and veterinary support.", "এই মডিউলে গবাদিপশু, পোলট্রি ও পাখির ব্যবসাকে পণ্য তালিকাভুক্ত করা, স্বাস্থ্যের তথ্য জানানো এবং ক্রেতা ও পশু চিকিৎসকের কাছে পৌঁছানোর জায়গা দেওয়ার পরিকল্পনা।"],
    [["Farmers and breeders", "খামারি ও প্রজননকারী"], ["Buyers", "ক্রেতা"], ["Veterinary professionals", "পশু চিকিৎসক"]], [0, 2, 8, 4, 10]),
  medicine: d(
    ["Medicine Delivery is planned to let people order from pharmacies and receive medicine at home, with prescription handling designed with care for privacy.", "ওষুধ ডেলিভারিতে ফার্মেসি থেকে অর্ডার করে ঘরে ওষুধ পাওয়ার পরিকল্পনা, যেখানে প্রেসক্রিপশনের তথ্য গোপনীয়তার দিকে নজর রেখে পরিচালিত হবে।"],
    [["Patients and families", "রোগী ও পরিবার"], ["Pharmacies", "ফার্মেসি"], ["Delivery partners", "ডেলিভারি পার্টনার"]], [0, 2, 9, 4, 6, 12]),
  doctor: d(
    ["Doctor & Healthcare is intended to help people find healthcare professionals, book appointments and keep health-related requests organised. It will be designed with strong privacy controls.", "ডাক্তার ও স্বাস্থ্যসেবার লক্ষ্য স্বাস্থ্যসেবা দেওয়ার মানুষদের খুঁজে পেতে, অ্যাপয়েন্টমেন্ট নিতে এবং স্বাস্থ্য-সংক্রান্ত অনুরোধ গুছিয়ে রাখতে সাহায্য করা। এতে গোপনীয়তার কড়া নিয়ন্ত্রণ থাকবে।"],
    [["Patients and families", "রোগী ও পরিবার"], ["Doctors and clinics", "ডাক্তার ও ক্লিনিক"], ["Diagnostic centres", "ডায়াগনস্টিক সেন্টার"]], [0, 2, 1, 9, 6, 12]),
  hotel: d(
    ["Hotel & Tourism is planned to help travellers discover places to stay and tour services within the country, and to help operators present and manage their offers.", "হোটেল ও পর্যটনে ভ্রমণকারীকে দেশের ভেতরে থাকার জায়গা ও ট্যুর সেবা খুঁজে পেতে এবং অপারেটরকে অফার উপস্থাপন ও পরিচালনা করতে সাহায্য করার পরিকল্পনা।"],
    [["Travellers and families", "ভ্রমণকারী ও পরিবার"], ["Hotels and resorts", "হোটেল ও রিসোর্ট"], ["Tour operators", "ট্যুর অপারেটর"]], [0, 8, 9, 4, 13, 11]),
  grocery: d(
    ["The Grocery & Market module is intended to connect local shops and markets with customers, so everyday essentials can be ordered and delivered.", "বাজার ও মুদি মডিউলের লক্ষ্য এলাকার দোকান ও বাজারকে গ্রাহকের সাথে যুক্ত করা, যাতে প্রতিদিনের জিনিস অর্ডার করে পাওয়া যায়।"],
    [["Households", "পরিবার"], ["Local grocers and market sellers", "এলাকার মুদি ও বাজারের বিক্রেতা"], ["Delivery partners", "ডেলিভারি পার্টনার"]], [0, 7, 8, 9, 4, 6]),
  matrimonial: d(
    ["This module is planned as a respectful platform for matrimonial connections, with identity checks, privacy controls and room for family involvement.", "এই মডিউলটি বিয়ের সম্বন্ধের জন্য একটি সম্মানজনক প্ল্যাটফর্ম হিসেবে পরিকল্পিত, যেখানে পরিচয় যাচাই, গোপনীয়তার নিয়ন্ত্রণ ও পরিবারের অংশগ্রহণের সুযোগ থাকবে।"],
    [["Individuals and families", "ব্যক্তি ও পরিবার"], ["Guardians", "অভিভাবক"]], [0, 2, 12, 1, 6]),
  jobs: d(
    ["The Job Marketplace is intended to connect job seekers with employers, with profiles, listings and applications in one place.", "চাকরি মার্কেটপ্লেসের লক্ষ্য প্রোফাইল, বিজ্ঞাপন ও আবেদন এক জায়গায় রেখে চাকরিপ্রার্থী ও নিয়োগদাতাকে যুক্ত করা।"],
    [["Job seekers and students", "চাকরিপ্রার্থী ও শিক্ষার্থী"], ["Employers", "নিয়োগদাতা"], ["Recruiters", "নিয়োগ প্রতিষ্ঠান"]], [0, 2, 8, 1, 10, 9]),
  future: d(
    ["KAMLA is built as a set of modules on a shared core. This slot stands for the services that can be introduced later, by KAMLA or together with partners, without rebuilding the foundation.", "KAMLA অভিন্ন ভিত্তির ওপর কয়েকটি মডিউল হিসেবে তৈরি হচ্ছে। এই স্থান ভবিষ্যতের সেইসব সেবার জন্য, যা ভিত্তি নতুন করে না বানিয়ে KAMLA বা পার্টনারদের সাথে যুক্ত করা যাবে।"],
    [["Partners and organisations", "পার্টনার ও প্রতিষ্ঠান"], ["Developers", "ডেভেলপার"], ["Communities", "কমিউনিটি"]], [13, 1, 0, 12, 5, 11]),
};
