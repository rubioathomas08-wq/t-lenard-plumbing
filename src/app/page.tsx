"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const services = [
  {
    title: "Emergency Plumbing",
    description:
      "Burst pipe at 2 AM? We're on it. Our team is available around the clock for any plumbing emergency.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    title: "Drain Cleaning",
    description:
      "Slow drains or full clogs — we clear them fast with professional equipment. No mess, no guesswork.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Water Heaters",
    description:
      "Installation, repair, and replacement. We work with all major brands to keep your hot water running.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  {
    title: "Leak Detection",
    description:
      "Hidden leaks can cause major damage. We find them fast and fix them right — saving you money on repairs.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
];

const steps = [
  {
    num: "01",
    title: "Call Us Anytime",
    description: "Give us a call at (615) 904-4046 — day or night. We answer 24/7.",
  },
  {
    num: "02",
    title: "We Diagnose the Problem",
    description: "Our experienced team arrives quickly, assesses the issue, and gives you a clear, honest quote.",
  },
  {
    num: "03",
    title: "We Fix It Right",
    description: "We get the job done efficiently with quality parts and workmanship you can count on.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-dark-bg to-dark-bg" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary font-semibold text-sm tracking-wider uppercase mb-4"
          >
            24/7 Plumbing Services in Murfreesboro, TN
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-off-white leading-tight mb-6"
          >
            Your Trusted Local{" "}
            <span className="text-primary">Plumber</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-text text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            From emergency repairs to routine maintenance — T. Lenard Plumbing
            & Drain has been keeping Murfreesboro homes and businesses running
            smoothly. Call us anytime.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href="tel:6159044046" className="text-base px-8 py-4">
              Call (615) 904-4046
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              className="text-base px-8 py-4"
            >
              Get a Free Quote
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services overview */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-2">
            What We Do
          </p>
          <h2 className="font-display font-bold text-2xl md:text-4xl text-off-white">
            Plumbing Services You Can Count On
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-primary mb-4">{service.icon}</div>
              <h3 className="font-display font-semibold text-lg text-off-white mb-2">
                {service.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* How it works */}
      <SectionWrapper className="bg-dark-card/50 rounded-2xl">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-2">
            How It Works
          </p>
          <h2 className="font-display font-bold text-2xl md:text-4xl text-off-white">
            Getting Help Is Easy
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <span className="font-display text-5xl font-bold text-primary/20 block mb-2">
                {step.num}
              </span>
              <h3 className="font-display font-semibold text-lg text-off-white mb-2">
                {step.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Real review */}
      <SectionWrapper>
        <div className="bg-dark-card border border-white/5 rounded-xl p-8 md:p-10 text-center max-w-3xl mx-auto">
          <div className="flex justify-center gap-1 mb-4">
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
          <p className="text-off-white text-lg md:text-xl italic leading-relaxed mb-4">
            &ldquo;Todd is my Plumber Guy he was AWESOME saved me from a huge
            repair.&rdquo;
          </p>
          <p className="text-gray-text text-sm">— Verified Google Review</p>
          <p className="text-primary font-semibold text-sm mt-2">
            4.7 Stars &middot; 47 Reviews on Google
          </p>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-display font-bold text-2xl md:text-4xl text-off-white mb-4">
            Need a Plumber? We&apos;re Ready.
          </h2>
          <p className="text-gray-text text-base md:text-lg max-w-xl mx-auto mb-6">
            Whether it&apos;s an emergency or a routine job, T. Lenard Plumbing
            is just one call away. Serving Murfreesboro and surrounding areas
            24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="tel:6159044046" className="text-base px-8 py-4">
              Call Now
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              className="text-base px-8 py-4"
            >
              Request a Quote
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
