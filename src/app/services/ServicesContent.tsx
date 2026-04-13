"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const services = [
  {
    title: "Emergency Plumbing",
    description:
      "Plumbing problems don't wait for business hours, and neither do we. Whether it's a burst pipe, a major leak, or a backed-up sewer line, our team is available 24 hours a day, 7 days a week. We respond fast and get the problem under control before it causes more damage.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    title: "Drain Cleaning & Repair",
    description:
      "Slow drains are more than an annoyance — they can lead to bigger problems down the road. We use professional-grade tools to clear clogs in kitchen sinks, bathroom drains, shower drains, and main sewer lines. If your drain is damaged, we'll repair or replace it.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Water Heater Service",
    description:
      "No hot water? We handle installation, repair, and replacement for all types of water heaters — tank and tankless. Whether your unit is old and inefficient or just stopped working, we'll get your hot water back fast.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  {
    title: "Leak Detection & Pipe Repair",
    description:
      "Hidden leaks can cause serious water damage and drive up your water bill. We use modern detection methods to find leaks behind walls, under floors, and underground — then fix them right the first time.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
  {
    title: "Sewer Line Services",
    description:
      "Sewer problems are messy and stressful. We offer sewer line inspection, cleaning, repair, and replacement. If your drains are backing up or you smell something off, call us before it gets worse.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1m0 0L11.42 4.97m-5.1 5.1H20.8" />
      </svg>
    ),
  },
  {
    title: "Fixture Installation",
    description:
      "Upgrading your kitchen or bathroom? We install faucets, toilets, sinks, garbage disposals, and more. Professional installation means no leaks, no hassle, and everything works like it should.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1m0 0L11.42 4.97m-5.1 5.1H20.8" />
      </svg>
    ),
  },
];

const faqs = [
  {
    q: "Do you offer free estimates?",
    a: "Yes. Give us a call and we'll come out to assess the job and give you an honest quote before any work begins.",
  },
  {
    q: "Are you available for emergencies?",
    a: "Absolutely. We're available 24 hours a day, 7 days a week — including holidays. Call (615) 904-4046 anytime.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Murfreesboro and the surrounding Rutherford County area, including Smyrna, La Vergne, and Eagleville.",
  },
  {
    q: "How fast can you get to my house?",
    a: "For emergencies, we aim to be at your door as quickly as possible — often within the hour depending on your location.",
  },
  {
    q: "Do you work on commercial properties?",
    a: "Yes. We handle both residential and commercial plumbing jobs, big and small.",
  },
];

export default function ServicesContent() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <SectionWrapper>
        <div className="text-center">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-2">
            Our Services
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-off-white mb-4">
            Full-Service Plumbing for{" "}
            <span className="text-primary">Every Job</span>
          </h1>
          <p className="text-gray-text text-base md:text-lg max-w-2xl mx-auto">
            From clogged drains to complete repiping, T. Lenard Plumbing has the
            tools and experience to handle it all. Serving Murfreesboro and
            Rutherford County 24/7.
          </p>
        </div>
      </SectionWrapper>

      {/* Services grid */}
      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-dark-card border border-white/5 rounded-xl p-8 hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-primary mb-4">{service.icon}</div>
              <h2 className="font-display font-semibold text-xl text-off-white mb-3">
                {service.title}
              </h2>
              <p className="text-gray-text text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm tracking-wider uppercase mb-2">
            Common Questions
          </p>
          <h2 className="font-display font-bold text-2xl md:text-4xl text-off-white">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6"
            >
              <h3 className="font-display font-semibold text-off-white mb-2">
                {faq.q}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-off-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-text max-w-xl mx-auto mb-6">
            Call us today or send us a message. We&apos;ll get back to you fast
            with a free estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="tel:6159044046">Call (615) 904-4046</Button>
            <Button href="/contact" variant="secondary">
              Send a Message
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
