import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us — T. Lenard Plumbing & Drain Inc. | Murfreesboro, TN",
  description:
    "Learn about T. Lenard Plumbing & Drain Inc. — a trusted, locally-owned plumbing company serving Murfreesboro, TN and Rutherford County. Available 24/7.",
};

export default function AboutPage() {
  return <AboutContent />;
}
