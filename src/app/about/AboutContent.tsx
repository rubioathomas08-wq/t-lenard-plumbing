"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const values = [
  {
    title: "Available 24/7",
    description:
      "Plumbing emergencies don't happen on a schedule. That's why we're available around the clock — day, night, weekends, and holidays.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Honest Pricing",
    description:
      "No hidden fees, no surprise charges. We give you a clear quote before any work starts, and we stick to it.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Locally Owned",
    description:
      "We're based right here in Murfreesboro. When you call us, you're talking to your neighbors — not a call center.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    title: "Quality Work",
    description:
      "We do the job right the first time using quality parts and proven methods. No shortcuts, no callbacks.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
];

export default function AboutContent() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <SectionWrapper>
        <div className="text-center">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-2">
            About Us
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-off-white mb-4">
            Murfreesboro&apos;s Trusted{" "}
            <span className="text-primary">Plumbing Team</span>
          </h1>
          <p className="text-gray-text text-base md:text-lg max-w-2xl mx-auto">
            T. Lenard Plumbing & Drain Inc. has been proudly serving
            Murfreesboro, TN and Rutherford County with reliable, honest
            plumbing services.
          </p>
        </div>
      </SectionWrapper>

      {/* Story */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-off-white mb-4">
              Built on Hard Work & Trust
            </h2>
            <div className="space-y-4 text-gray-text text-sm leading-relaxed">
              <p>
                T. Lenard Plumbing & Drain was founded with a simple idea: treat
                every customer the way you&apos;d want to be treated. That means
                showing up on time, being upfront about costs, and doing the job
                right — no excuses.
              </p>
              <p>
                We&apos;re a locally-owned company based right here in
                Murfreesboro. Our team handles everything from small repairs to
                major plumbing projects for homeowners and businesses across
                Rutherford County.
              </p>
              <p>
                With a 4.7-star rating on Google and dozens of satisfied
                customers, we&apos;ve earned our reputation one job at a time.
                When you call T. Lenard Plumbing, you&apos;re not getting a
                corporate call center — you&apos;re getting a neighbor who takes
                pride in their work.
              </p>
            </div>
          </div>
          <div className="bg-dark-card border border-white/5 rounded-2xl p-8 flex items-center justify-center min-h-[300px]">
            <div className="text-center">
              <div className="font-display text-6xl font-bold text-primary mb-2">
                4.7
              </div>
              <div className="flex justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-text text-sm">
                Stars on Google &middot; 47 Reviews
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-2">
            Why Choose Us
          </p>
          <h2 className="font-display font-bold text-2xl md:text-4xl text-off-white">
            What Sets Us Apart
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-primary mb-3">{value.icon}</div>
              <h3 className="font-display font-semibold text-lg text-off-white mb-2">
                {value.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-off-white mb-4">
            Let&apos;s Get Your Plumbing Fixed
          </h2>
          <p className="text-gray-text max-w-xl mx-auto mb-6">
            Call us today or send a message. Free estimates, no pressure — just
            honest plumbing work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="tel:6159044046">Call (615) 904-4046</Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
