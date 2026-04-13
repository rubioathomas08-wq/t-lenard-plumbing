import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us — T. Lenard Plumbing & Drain Inc. | Murfreesboro, TN",
  description:
    "Get in touch with T. Lenard Plumbing & Drain Inc. Call (615) 904-4046 or send us a message for a free estimate. Available 24/7 in Murfreesboro, TN.",
};

export default function ContactPage() {
  return <ContactContent />;
}
