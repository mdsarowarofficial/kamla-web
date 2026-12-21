import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Legal
      title={{ en: "Privacy Policy", bn: "গোপনীয়তা নীতি" }}
      sections={[
        [{ en: "What we collect", bn: "কী তথ্য নিই" }, { en: "Only what you choose to send in the contact form: name, mobile number or email, topic and message.", bn: "যোগাযোগ ফর্মে আপনি যা পাঠান শুধু তাই: নাম, মোবাইল নম্বর বা ইমেইল, বিষয় ও বার্তা।" }],
        [{ en: "How we use it", bn: "কীভাবে ব্যবহার করি" }, { en: "To reply to you and to understand interest in KAMLA services.", bn: "আপনাকে উত্তর দিতে এবং সেবায় আগ্রহ বুঝতে।" }],
        [{ en: "Sharing", bn: "শেয়ার করা" }, { en: "We do not sell your information. A form processing provider may handle it on our behalf.", bn: "আমরা আপনার তথ্য বিক্রি করি না। ফর্ম প্রক্রিয়াকারী সেবা আমাদের পক্ষে তথ্যটি পরিচালনা করতে পারে।" }],
        [{ en: "Your choices", bn: "আপনার অধিকার" }, { en: "You can ask us to correct or delete what you sent through the contact page.", bn: "যোগাযোগ পেজের মাধ্যমে আপনার পাঠানো তথ্য সংশোধন বা মুছে ফেলতে বলতে পারেন।" }],
      ]}
    />
  );
}
