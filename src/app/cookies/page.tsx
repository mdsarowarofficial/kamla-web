import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Cookie Policy", alternates: { canonical: "/cookies" } };

export default function Cookies() {
  return (
    <Legal
      title={{ en: "Cookie Policy", bn: "কুকি নীতি" }}
      sections={[
        [{ en: "Cookies", bn: "কুকি" }, { en: "This website does not set tracking or advertising cookies.", bn: "এই ওয়েবসাইট ট্র্যাকিং বা বিজ্ঞাপনের কুকি ব্যবহার করে না।" }],
        [{ en: "Local storage", bn: "লোকাল স্টোরেজ" }, { en: "Your language choice is saved in your browser so the site opens in that language next time.", bn: "আপনার বাছাই করা ভাষা ব্রাউজারে সংরক্ষিত থাকে যাতে পরেরবার সেই ভাষায় খোলে।" }],
        [{ en: "Changes", bn: "পরিবর্তন" }, { en: "If analytics or cookies are added later, this page will be updated first.", bn: "পরে অ্যানালিটিক্স বা কুকি যোগ করা হলে আগে এই পেজ হালনাগাদ করা হবে।" }],
      ]}
    />
  );
}
