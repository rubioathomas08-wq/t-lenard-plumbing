import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Our Services — T. Lenard Plumbing & Drain Inc. | Murfreesboro, TN",
  description:
    "Full-service plumbing in Murfreesboro, TN. Emergency repairs, drain cleaning, water heater service, leak detection, sewer lines, and fixture installation. Call (615) 904-4046.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
