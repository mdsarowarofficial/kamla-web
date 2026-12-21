import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Legal
      title={{ en: "Terms & Conditions", bn: "শর্তাবলি" }}
      sections={[
        [{ en: "About this website", bn: "এই ওয়েবসাইট সম্পর্কে" }, { en: "This website presents the KAMLA ecosystem and its plans. It does not sell or provide any service yet.", bn: "এই ওয়েবসাইট KAMLA ইকোসিস্টেম ও পরিকল্পনা তুলে ধরে। এখনো কোনো সেবা বিক্রি বা প্রদান করে না।" }],
        [{ en: "Plans may change", bn: "পরিকল্পনা বদলাতে পারে" }, { en: "Service descriptions, statuses and features are plans and may change without notice.", bn: "সেবার বিবরণ, অবস্থা ও সুবিধা পরিকল্পনা মাত্র এবং পূর্বঘোষণা ছাড়া বদলাতে পারে।" }],
        [{ en: "No commitment", bn: "কোনো বাধ্যবাধকতা নেই" }, { en: "Registering interest does not create an account, order or partnership agreement.", bn: "আগ্রহ জানালে কোনো অ্যাকাউন্ট, অর্ডার বা অংশীদারিত্ব চুক্তি তৈরি হয় না।" }],
        [{ en: "Brand and content", bn: "ব্র্যান্ড ও বিষয়বস্তু" }, { en: "The KAMLA name, logo and site content may not be reused without permission.", bn: "অনুমতি ছাড়া KAMLA নাম, লোগো ও বিষয়বস্তু ব্যবহার করা যাবে না।" }],
      ]}
    />
  );
}
