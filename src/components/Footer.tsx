import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "GBPC",
      links: [
        { href: "/how-it-works", label: "How it works" },
        { href: "/transparency", label: "Transparency" },
        { href: "/fees", label: "Fees" },
        { href: "/about-us", label: "About us" }
      ]
    },
    {
      title: "Main Use Cases",
      links: [
        { href: "/#go-Individuals", label: "For Individuals" },
        { href: "/#go-Institutions", label: "For Institutions" },
        { href: "/#go-Exchanges", label: "For Exchanges" }
      ]
    },
    {
      title: "Developer",
      links: [
        { href: "#", label: "Documentation" },
        { href: "#", label: "API Reference" },
        { href: "#", label: "Testnet Faucet" },
        { href: "#", label: "Status" }
      ]
    },
    {
      title: "Resources",
      links: [
        { href: "/bug-bounty", label: "Bug Bounty" },
        { href: "/brand-assets", label: "Brand Assets" },
        { href: "/data-protection", label: "Data Protection" }
      ]
    },
    {
      title: "Support",
      links: [
        { href: "#", label: "FAQ" },
        { href: "/contact", label: "Contact" },
        { href: "#", label: "Legal & Privacy" }
      ]
    }
  ];

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Logo and Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 space-y-6">
            <Link href="/" className="inline-block transition-transform duration-300 hover:scale-105">
              <Image
                src="/images/logo_white.png"
                alt="GBPC Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              GBPC is a fully-backed digital version of the British Pound, built for institutions, fintech, and everyday users.
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-slate-700 transition-all duration-300"
                aria-label="Twitter"
              >
                <i className="bi bi-twitter text-lg"></i>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-slate-700 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin text-lg"></i>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-slate-700 transition-all duration-300"
                aria-label="GitHub"
              >
                <i className="bi bi-github text-lg"></i>
              </Link>
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-blue-400 transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-slate-400 text-sm">
              © {currentYear} GBPC. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <Link
                href="/data-protection"
                className="text-slate-400 hover:text-blue-400 transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-slate-400 hover:text-blue-400 transition-colors duration-300"
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                className="text-slate-400 hover:text-blue-400 transition-colors duration-300"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
