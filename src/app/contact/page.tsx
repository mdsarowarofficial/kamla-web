import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { contactCopy as c } from "@/content/copy";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "Join or Contact", description: "Join KAMLA or contact the team.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <section className="page">
      <div className="wrap narrow">
        <h1><T {...c.title} /></h1>
        <p className="lead"><T {...c.text} /></p>
        <ContactForm />
      </div>
    </section>
  );
}
