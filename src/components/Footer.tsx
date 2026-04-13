import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-12 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-xl text-off-white mb-3">
              T. Lenard Plumbing
            </h3>
            <p className="text-gray-text text-sm leading-relaxed">
              Trusted plumbing and drain services in Murfreesboro, TN.
              Available 24 hours a day, 7 days a week.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-off-white mb-3">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-text hover:text-primary transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-off-white mb-3">
              Contact
            </h4>
            <div className="flex flex-col gap-2 text-sm text-gray-text">
              <a
                href="tel:6159044046"
                className="hover:text-primary transition-colors"
              >
                (615) 904-4046
              </a>
              <p>206 Crenshaw Dr</p>
              <p>Murfreesboro, TN 37128</p>
              <p>Available 24/7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 text-center text-gray-text text-xs">
          &copy; {new Date().getFullYear()} T. Lenard Plumbing & Drain Inc. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}
