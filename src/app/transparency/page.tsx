import Image from 'next/image';

export default function Transparency() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-white min-h-[60vh] flex items-center">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-800 mb-8 leading-tight">
                Transparency
              </h1>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="relative group">
                <Image
                  src="/images/img9.png"
                  alt="Transparency illustration"
                  width={600}
                  height={400}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-r from-blue-50 to-white p-8 md:p-12 rounded-3xl border border-blue-100 animate-fade-in-up space-y-6">
            <p className="text-slate-700 text-lg leading-relaxed">
              The integrity and long-term trust of the GBPC stablecoin ecosystem are built on a robust framework of transparency, over-collateralization, and independent third-party validation. Our reserve management practices, regular audits, and secure technological infrastructure are aligned with the highest global standards for stablecoins and fiat-backed digital assets.
            </p>
            <p className="text-slate-700 text-lg leading-relaxed">
              Transparency is at the core of GBPC's design, users can independently verify the circulating supply of GBPC on-chain at any time. In addition, quarterly reserve attestations are published as downloadable audit reports below.
            </p>
          </div>
        </div>
      </section>

      {/* Reserves Composition Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 animate-fade-in-up">
            Reserves Composition
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Balances */}
            <div className="animate-fade-in-up">
              <h3 className="text-2xl font-bold text-slate-800 mb-8">Balances</h3>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-500">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 font-medium">Total GBP Balance</span>
                    <span className="text-2xl font-bold text-slate-800">£1,000,000</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-500">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 font-medium">GBPC Tokens in Circulation</span>
                    <span className="text-2xl font-bold text-slate-800">1,000,000 GBPC</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-500">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 font-medium">Reserve Ratio</span>
                    <span className="text-2xl font-bold text-green-600">100%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Chart */}
            <div className="animate-fade-in-up animation-delay-200">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-500 text-center">
                <Image
                  src="/images/chart.png"
                  alt="Reserve composition chart"
                  width={400}
                  height={300}
                  className="w-full h-auto transition-transform duration-500 hover:scale-105"
                />
                <p className="text-slate-600 mt-4">Real-time reserve composition breakdown</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Reports Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center animate-fade-in-up">
            Quarterly Audit Reports
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { quarter: "Q4 2024", date: "December 31, 2024" },
              { quarter: "Q3 2024", date: "September 30, 2024" },
              { quarter: "Q2 2024", date: "June 30, 2024" },
              { quarter: "Q1 2024", date: "March 31, 2024" },
              { quarter: "Q4 2023", date: "December 31, 2023" },
              { quarter: "Q3 2023", date: "September 30, 2023" }
            ].map((report, index) => (
              <div
                key={index}
                className={`group bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500 animate-fade-in-up`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <i className="bi bi-file-earmark-text text-white text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{report.quarter}</h3>
                  <p className="text-slate-600 mb-4">{report.date}</p>
                  <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                    Download Report
                    <i className="bi bi-download ml-2"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center animate-fade-in-up">
            KYC, KYB & AML Compliance
          </h2>

          <div className="bg-white p-8 md:p-12 rounded-3xl border border-blue-200 animate-fade-in-up animation-delay-200 space-y-8">
            <p className="text-slate-700 text-lg leading-relaxed">
              GBPC is committed to maintaining the highest standards of regulatory compliance, including Know Your Customer (KYC), Know Your Business (KYB), and Anti-Money Laundering (AML) protocols.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-shield-check text-white text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">Identity Verification</h3>
                  <p className="text-slate-600">Comprehensive verification procedures for all users including government-issued identification and proof of address.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-search text-white text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">Enhanced Due Diligence</h3>
                  <p className="text-slate-600">EDD procedures for higher-value transactions and elevated risk profiles with comprehensive risk assessment frameworks.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-graph-up text-white text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">Ongoing Monitoring</h3>
                  <p className="text-slate-600">Continuous transaction monitoring for suspicious activity patterns with automated flagging systems.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}