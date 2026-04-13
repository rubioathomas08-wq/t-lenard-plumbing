"use client";

import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", business: "", phone: "", email: "", service: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClasses =
    "w-full bg-dark-bg border border-white/10 rounded-lg px-4 py-3 text-off-white text-sm placeholder:text-gray-text/60 focus:outline-none focus:border-primary transition-colors";

  return (
    <main className="pt-20">
      <SectionWrapper>
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-2">
            Get In Touch
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-off-white mb-4">
            Contact Us
          </h1>
          <p className="text-gray-text text-base md:text-lg max-w-2xl mx-auto">
            Have a plumbing issue? Need an estimate? Fill out the form below or
            give us a call. We&apos;ll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClasses}
                />
                <input
                  type="text"
                  placeholder="Business Name (optional)"
                  value={formData.business}
                  onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                  className={inputClasses}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputClasses}
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClasses}
                />
              </div>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className={inputClasses}
              >
                <option value="">What do you need help with?</option>
                <option value="emergency">Emergency Plumbing</option>
                <option value="drain">Drain Cleaning & Repair</option>
                <option value="water-heater">Water Heater Service</option>
                <option value="leak">Leak Detection & Pipe Repair</option>
                <option value="sewer">Sewer Line Services</option>
                <option value="fixture">Fixture Installation</option>
                <option value="other">Other</option>
              </select>
              <textarea
                placeholder="Tell us about the issue..."
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={inputClasses + " resize-none"}
              />

              <Button type="submit" className="w-full py-4">
                {status === "sending" ? "Sending..." : "Send Message"}
              </Button>

              {status === "success" && (
                <p className="text-green-400 text-sm text-center">
                  Message sent! We&apos;ll get back to you shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-red-400 text-sm text-center">
                  Something went wrong. Please call us directly.
                </p>
              )}
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-dark-card border border-white/5 rounded-xl p-6">
              <h3 className="font-display font-semibold text-off-white mb-4">
                Contact Info
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-gray-text mb-1">Phone</p>
                  <a
                    href="tel:6159044046"
                    className="text-primary hover:text-primary-hover transition-colors font-semibold"
                  >
                    (615) 904-4046
                  </a>
                </div>
                <div>
                  <p className="text-gray-text mb-1">Address</p>
                  <p className="text-off-white">
                    206 Crenshaw Dr
                    <br />
                    Murfreesboro, TN 37128
                  </p>
                </div>
                <div>
                  <p className="text-gray-text mb-1">Hours</p>
                  <p className="text-off-white">Open 24 Hours</p>
                  <p className="text-gray-text text-xs mt-1">
                    Yes, even nights, weekends, and holidays.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-dark-card border border-white/5 rounded-xl p-6">
              <h3 className="font-display font-semibold text-off-white mb-2">
                No Risk, No Pressure
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                We provide free estimates on all jobs. There&apos;s no
                obligation — just honest advice and fair pricing. If we
                can&apos;t help, we&apos;ll tell you that too.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
