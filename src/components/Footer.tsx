import Link from "next/link";

const footerLinks = [
  {
    title: "Services",
    links: [
      { href: "/services", label: "All Services" },
      { href: "/services#heating", label: "Heating" },
      { href: "/services#cooling", label: "Cooling" },
      { href: "/services#maintenance", label: "Maintenance" },
      { href: "/services#air-quality", label: "Indoor Air Quality" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/", label: "Home" },
      { href: "/portfolio", label: "Portfolio" },
      { href: "/#reviews", label: "Reviews" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/contact", label: "Contact Us" },
      { href: "tel:4123165823", label: "Emergency Service" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/revive.jpg"
                alt="Revive Heating & Cooling logo"
                width={48}
                height={48}
                className="object-contain"
              />
              <div className="flex flex-col">
                <span className="text-base font-bold text-white leading-tight">
                  Revive
                </span>
                <span className="text-[10px] font-medium text-slate-400 uppercase tracking-[0.15em] leading-tight">
                  Heating & Cooling
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              More than just an HVAC company — we&apos;re your comfort
              partner. Reliable heating, cooling, and ventilation services
              across Pittsburgh and surrounding counties.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <a href="tel:4123165823" className="hover:text-accent transition-colors duration-300">(412) 316-5823</a>
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>7424 Washington Ave, Swissvale, PA 15218</span>
              </p>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-accent transition-colors duration-500"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Revive Heating & Cooling LLC. All
            rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Fully Licensed & Certified &middot; Serving Pittsburgh &
            Surrounding Counties
          </p>
        </div>
      </div>
    </footer>
  );
}
