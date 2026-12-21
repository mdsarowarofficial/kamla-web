/** Brand settings. Leave a value empty and the site hides it: nothing here is invented. */
export const site = {
  name: "KAMLA",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kamla.com",
  tagline: "One Platform. Many Possibilities.",
  title: "KAMLA — One Platform. Many Possibilities.",
  description:
    "KAMLA is building a connected multi-service digital ecosystem in Bangladesh, bringing everyday services, businesses, and opportunities together.",

  /** Where the contact form is sent. Empty = registration shows as not open yet. */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",

  // Add real details here when they exist.
  phone: "",
  email: "",
  whatsapp: "",
  address: "",
  social: { facebook: "", youtube: "", linkedin: "", x: "" },
};
