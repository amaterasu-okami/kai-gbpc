import Link from 'next/link';
import FAQ from '@/components/FAQ';
import Image from 'next/image';

const faqItems = [
  {
    question: "What is a stablecoin?",
    answer: "A stablecoin is a type of digital currency designed to maintain a stable value by being pegged to a reserve asset, such as a fiat currency. In the case of GBPC, it is pegged 1:1 to the British Pound (GBP), meaning each GBPC is backed by an equivalent amount of real GBP held in reserve.",
    defaultOpen: true
  },
  {
    question: "What ensures the stability of GBPC?",
    answer: "The stability of GBPC is ensured through a combination of real reserves, independent audits, and on-chain transparency. Every GBPC token in circulation is backed 1:1 by fiat funds held in segregated bank accounts, regularly verified by third-party, independent auditing firms. This mechanism eliminates any risk of under-collateralization or manipulation. Unlike many centralized stablecoins that operate opaquely, GBPC is designed to be transparent and decentralized in its usage, allowing anyone to verify the circulating supply, smart contract activity, and reserve availability through public reports."
  },
  {
    question: "Can I convert GBPC to GBP?",
    answer: "Yes, GBPC is designed to be easily convertible into British pounds (GBP). Conversions can be carried out directly through our partner exchange or via integration with regulated payment service providers. Our goal is to ensure a smooth and user-friendly experience for both retail and institutional users. Additionally, we are partnering with licensed Electronic Money Institutions (EMIs) to securely manage fiat deposits, withdrawals, and conversions, ensuring full transparency and regulatory compliance."
  },
  {
    question: "How are the reserves protected?",
    answer: "The GBPC reserves are held in bank accounts at regulated and secure financial institutions. Access to these funds is strictly controlled, with multi-level security procedures and legal oversight. No single entity can access or move the funds without multiple approvals. We also conduct independent audits by qualified third parties to provide full transparency and ensure the integrity of the reserves."
  },
  {
    question: "What is the difference between GBPC and other stablecoins like USDT/USDC?",
    answer: "GBPC is a stablecoin pegged to the British Pound (GBP), designed to meet the needs of both international financial institutions and global users. Unlike USDT or USDC, GBPC operates under a multi-jurisdictional framework, and is fully backed by reserves verified by independent auditors. It offers speed, efficiency, and global accessibility as major stablecoins, but with a strong emphasis on transparency, security, and institutional compliance. It can be used worldwide for instant transfers, payments, exchanges, and DeFi applications across multiple compatible blockchains."
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-gray-50 pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.05)_0%,_transparent_50%)] -z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,_rgba(59,130,246,0.01)_25%,_transparent_25%),_linear-gradient(-45deg,_rgba(59,130,246,0.01)_25%,_transparent_25%)] bg-[length:60px_60px] -z-10" />

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" id="go-Exchanges">
            {/* Text Content */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-6">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold">
                  <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-clip-text text-transparent">
                    GBPC
                  </span>
                </h1>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Trusted, Transparent, British
                </h2>
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl">
                  GBPC is a fully-backed digital version of the British Pound, built
                  for institutions, fintech, and everyday users. Send Pounds as easily
                  as a text.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 relative z-20">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25 cursor-pointer pointer-events-auto"
                  style={{ position: 'relative', zIndex: 30 }}
                >
                  Get Started
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-blue-400 border-2 border-blue-400 rounded-xl hover:bg-blue-400 hover:text-white transition-all duration-300 hover:scale-105 cursor-pointer pointer-events-auto"
                  style={{ position: 'relative', zIndex: 30 }}
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative z-10 group">
                <Image
                  src="/images/img1.png"
                  alt="GBPC Illustration"
                  width={600}
                  height={400}
                  priority
                  className="w-full h-auto rounded-2xl transition-all duration-700 group-hover:scale-105 group-hover:rotate-1"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-2xl rounded-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
            </div>
          </div>
        </div>
      </section>      {/* For Institutions Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative order-2 lg:order-1 group">
              <Image
                src="/images/img2.png"
                alt="For Institutions"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl transition-all duration-500 border border-gray-100 group-hover:scale-105 group-hover:-rotate-1"
              />
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <div className="space-y-6">
                <Link href="/how-it-works#institutions">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
                    For Institutions
                  </h2>
                </Link>
                <h3 className="text-xl md:text-2xl font-semibold text-blue-600">
                  Bridging Traditional Finance with Blockchain Innovation
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed" id="go-Institutions">
                  GBPC is a fully-backed digital version of the British Pound, built for institutions, fintech, and everyday users. Send Pounds as easily as a text. Settle any amount in seconds 24/7, without borders, intermediaries or delays. Enable real-time treasury operations, faster B2B payments, cross-border transfers and automated financial flows with lower cost and higher precision.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-3 px-6 py-3 bg-blue-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  <i className="bi bi-lightning-charge text-2xl text-blue-600"></i>
                  <span className="text-gray-800 font-medium">Instant Settlement</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 bg-blue-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <i className="bi bi-globe text-2xl text-blue-600"></i>
                  <span className="text-gray-800 font-medium">Global Access</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 bg-blue-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <i className="bi bi-shield-check text-2xl text-blue-600"></i>
                  <span className="text-gray-800 font-medium">Regulatory Compliant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Individuals Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <Link href="/how-it-works#individuals">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 hover:text-blue-600 transition-colors duration-300 cursor-pointer" id="go-Individuals">
                    For Individuals
                  </h2>
                </Link>
                <h3 className="text-xl md:text-2xl font-semibold text-blue-600">
                  What the Pound Was Always Meant to Be
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Your money should move as fast as you do! GBPC brings the power of the British Pound to the blockchain—giving you full control over your finances, instantly and globally.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  <i className="bi bi-wallet2 text-2xl text-blue-600"></i>
                  <span className="text-gray-800 font-medium">Full Control</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <i className="bi bi-clock text-2xl text-blue-600"></i>
                  <span className="text-gray-800 font-medium">Instant Transfers</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:scale-105 hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <i className="bi bi-coin text-2xl text-blue-600"></i>
                  <span className="text-gray-800 font-medium">Low Fees</span>
                </div>
              </div>
            </div>

            <div className="relative group">
              <Image
                src="/images/img3.png"
                alt="For Individuals"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl transition-all duration-500 border border-gray-100 group-hover:scale-105 group-hover:rotate-1"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative order-2 lg:order-1 group">
              <Image
                src="/images/img4.png"
                alt="Transparency"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl transition-all duration-500 border border-gray-100 group-hover:scale-105 group-hover:-rotate-1"
              />
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <div className="space-y-6">
                <Link href="/transparency">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
                    Transparency
                  </h2>
                </Link>
                <div className="space-y-4">
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Transparency is at the heart of GBPC. Every token is backed 1:1 by real British Pounds held in secure, regulated financial institutions.
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Our operations are designed with global compliance and auditability, giving users and partners confidence in the integrity, stability, and verifiability of our reserves.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200 transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">1:1</div>
                  <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">Backed Ratio</div>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200 transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">24/7</div>
                  <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">Monitoring</div>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200 transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">100%</div>
                  <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">Auditable</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Networks Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                Supported Networks
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                The Support Network connects and maintains GBPC across multiple blockchains, ensuring stability, interoperability, and real-time availability on testnets and mainnets.
              </p>
            </div>

            <div className="relative group">
              <Image
                src="/images/img5.png"
                alt="Supported Networks"
                width={1320}
                height={296}
                className="w-full h-auto max-w-6xl mx-auto rounded-2xl transition-all duration-700 border border-gray-100 bg-white group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                GBPC is planned for launch on leading blockchains to ensure broad accessibility and interoperability.
              </p>
            </div>

            <div className="text-left">
              <FAQ items={faqItems} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
