import Image from 'next/image';
import {
  FaUserCheck,
  FaBolt,
  FaPaperPlane,
  FaGlobe,
  FaMoneyBillWave,
  FaInfinity,
  FaTachometerAlt,
  FaEye,
  FaBuilding,
  FaHandshake,
  FaChartLine,
  FaRocket,
  FaShieldAlt,
  FaCogs
} from 'react-icons/fa';

export default function HowItWorks() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-white min-h-screen flex items-center">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-800 mb-8 leading-tight">
                How it works
              </h1>

              <div className="space-y-6 text-slate-600">
                <p className="text-lg md:text-xl leading-relaxed">
                  A stablecoin is a cryptocurrency whose value is anchored to a stable asset (such as pound) and it has several advantages, including avoiding the volatility of classic crypto, instant and global transfers, low fees and compatibility with blockchain.
                </p>
                <p className="text-lg md:text-xl leading-relaxed">
                  The GBPC stablecoin is designed to bridge the gap between traditional finance and blockchain innovation. In an increasingly interconnected and digital global economy, the demand for reliable, transparent, and borderless financial instruments has never been greater. GBPC responds to this demand by combining the familiarity and stability of fiat currency with the speed, programmability, and global reach of blockchain technology.
                </p>
              </div>
            </div>

            <div className="animate-fade-in-up animation-delay-200">
              <div className="relative group">
                <Image
                  src="/images/img6.png"
                  alt="How it works illustration"
                  width={600}
                  height={400}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GBCP Lifecycle Video Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white" id="institutions">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-12 animate-fade-in-up">
            GBCP Lifecycle
          </h2>

          <div className="group relative max-w-5xl mx-auto rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-500 animate-fade-in-up animation-delay-200">
            <video
              controls
              className="w-full h-[400px] md:h-[640px] object-cover group-hover:scale-105 transition-transform duration-700"
            >
              <source src="/video/video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* For Institutions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 animate-fade-in-up">
              For institutions
            </h2>
            <p className="text-xl md:text-2xl text-slate-700 mb-6 animate-fade-in-up animation-delay-100">
              GBPC: Bridging Traditional Finance with Blockchain Innovation
            </p>
            <p className="text-slate-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
              Built for banks, fintechs, payment providers and investment firms, GBPC merges the trust of fiat with the speed and programmability of blockchain.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: "icon1.png", text: "24/7" },
              { icon: "icon2.png", text: "No borders, intermediaries or delays" },
              { icon: "icon3.png", text: "Real time operations" },
              { icon: "icon4.png", text: "First and Faster stable B2B" },
              { icon: "icon5.png", text: "Cheaper than GBP" },
              { icon: "icon6.png", text: "Faster than GBP" },
              { icon: "icon7.png", text: "Collateral Managements" },
              { icon: "icon8.png", text: "Self Custody" }
            ].map((feature, index) => (
              <div
                key={index}
                className={`group p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500 text-center animate-fade-in-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 flex justify-center">
                  <Image
                    src={`/images/icon/${feature.icon}`}
                    alt={feature.text}
                    width={40}
                    height={40}
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="text-slate-700 font-medium text-sm leading-relaxed">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Individuals Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 animate-fade-in-up">
              For Individuals
            </h2>
            <p className="text-xl md:text-2xl text-slate-700 mb-6 animate-fade-in-up animation-delay-100">
              GBPC: What the Pound Was Always Meant to Be
            </p>
            <p className="text-slate-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
              Your money should move as fast as you do! GBPC brings the power of the British Pound to the blockchain—giving you FULL CONTROL over your finances, instantly and globally. No more waiting for transfers, no more surprise fees, no more limits but with the speed, transparency and reliability of true financial freedom. Send, receive or save in real time, from your phone, your wallet or anywhere life takes you, It's your pound.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: "FaUserCheck", text: "full control" },
              { icon: "FaBolt", text: "instantly" },
              { icon: "FaPaperPlane", text: "send and receive" },
              { icon: "FaGlobe", text: "globally" },
              { icon: "FaMoneyBillWave", text: "no surprise fees" },
              { icon: "FaInfinity", text: "no limits" },
              { icon: "FaTachometerAlt", text: "speed" },
              { icon: "FaEye", text: "transparency" }
            ].map((feature, index) => {
              const IconComponent = {
                FaUserCheck,
                FaBolt,
                FaPaperPlane,
                FaGlobe,
                FaMoneyBillWave,
                FaInfinity,
                FaTachometerAlt,
                FaEye
              }[feature.icon];

              return (
                <div
                  key={index}
                  className={`group p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500 text-center animate-fade-in-up`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="mb-4 flex justify-center">
                    {IconComponent && (
                      <IconComponent
                        className="w-10 h-10 text-blue-500 group-hover:scale-110 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <p className="text-slate-700 font-medium text-sm leading-relaxed capitalize">
                    {feature.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* For Exchanges Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-slate-50 to-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
              For Exchanges
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Integrate GBPC seamlessly into your exchange platform and offer your users the stability and convenience of a pound-backed stablecoin.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {[
              {
                icon: 'FaBuilding',
                title: 'Easy Integration',
                description: 'Simple API integration with comprehensive documentation and developer support to get GBPC listed on your exchange quickly.'
              },
              {
                icon: 'FaHandshake',
                title: 'Partnership Support',
                description: 'Dedicated partnership team to help with technical implementation, marketing support, and ongoing relationship management.'
              },
              {
                icon: 'FaChartLine',
                title: 'Market Making',
                description: 'Liquidity provision and market making support to ensure optimal trading experience for your users from day one.'
              },
              {
                icon: 'FaRocket',
                title: 'Fast Settlement',
                description: 'Instant settlement capabilities with blockchain-based transparency and reduced counterparty risk for your operations.'
              },
              {
                icon: 'FaShieldAlt',
                title: 'Regulatory Compliance',
                description: 'Fully regulated stablecoin with transparent reserves and regular audits to meet your compliance requirements.'
              },
              {
                icon: 'FaCogs',
                title: 'Technical Excellence',
                description: 'Built on robust blockchain infrastructure with proven smart contracts and enterprise-grade security standards.'
              }
            ].map((feature, index) => {
              const IconComponent = {
                FaBuilding,
                FaHandshake,
                FaChartLine,
                FaRocket,
                FaShieldAlt,
                FaCogs
              }[feature.icon];

              return (
                <div
                  key={index}
                  className={`group p-6 md:p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 text-center animate-fade-in-up`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="mb-4 md:mb-6 flex justify-center">
                    {IconComponent && (
                      <IconComponent
                        className="w-10 h-10 md:w-12 md:h-12 text-blue-500 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
                      />
                    )}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-slate-800 mb-3 md:mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>          {/* Currently Listed On Section */}
          <div className="mb-20 animate-fade-in-up animation-delay-600">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="animate-fade-in-up">
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                  Currently Listed On
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed animate-fade-in-up animation-delay-100">
                  GBPC is already available on leading exchanges, providing liquidity and accessibility for institutional and retail traders worldwide.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 animate-fade-in-up animation-delay-200 group">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm md:text-base text-slate-700 group-hover:text-blue-600 transition-colors duration-300">High liquidity trading pairs</span>
                  </div>
                  <div className="flex items-center space-x-3 animate-fade-in-up animation-delay-300 group">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm md:text-base text-slate-700 group-hover:text-blue-600 transition-colors duration-300">24/7 market availability</span>
                  </div>
                  <div className="flex items-center space-x-3 animate-fade-in-up animation-delay-400 group">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-sm md:text-base text-slate-700 group-hover:text-blue-600 transition-colors duration-300">Institutional-grade security</span>
                  </div>
                </div>
              </div>

              <div className="order-first lg:order-last animate-fade-in-up animation-delay-500">
                <div className="group">
                  <Image
                    src="/images/img8.png"
                    alt="Currently listed exchanges"
                    width={500}
                    height={120}
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 md:mb-6">
                Ready to List GBPC?
              </h3>
              <p className="text-base md:text-lg text-slate-600 mb-6 md:mb-8 leading-relaxed">
                Join the growing ecosystem of exchanges offering GBPC to their users. Our team is ready to support your integration process from start to finish.
              </p>

              <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-sm md:text-base text-slate-700">Comprehensive technical documentation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-sm md:text-base text-slate-700">Dedicated integration support team</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-sm md:text-base text-slate-700">Marketing and promotional support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-sm md:text-base text-slate-700">Ongoing technical and business support</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-medium hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base">
                  Contact Partnership Team
                </button>
                <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-medium hover:scale-105 hover:-translate-y-1 transition-all duration-300 text-sm md:text-base">
                  View Documentation
                </button>
              </div>
            </div>

            <div className="animate-fade-in-up animation-delay-200 order-first lg:order-last">
              <div className="relative group">
                <Image
                  src="/images/img_ba.png"
                  alt="Exchange partnership illustration"
                  width={500}
                  height={400}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
