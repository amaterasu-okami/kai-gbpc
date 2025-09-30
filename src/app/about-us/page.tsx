import Image from 'next/image';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-gray-50 pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.05)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,_rgba(59,130,246,0.01)_25%,_transparent_25%),_linear-gradient(-45deg,_rgba(59,130,246,0.01)_25%,_transparent_25%)] bg-[length:60px_60px]" />

        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text Content */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-6">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-clip-text text-transparent">
                  About us
                </h1>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Bridging Trust and Innovation in the Digital Economy
                </h2>
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
                  We started this project with one belief: money, as we know it, needs to evolve. In a world that's becoming increasingly digital and interconnected, people deserve faster, fairer, and more transparent ways to hold and transfer value—without being limited by outdated systems or geography.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our goal is not just to build another crypto product, but to create a tool that can work seamlessly within existing financial realities while offering the benefits of decentralization and blockchain. With GBPC, we're building something practical, reliable, and aligned with real-world use.
                </p>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative z-10 group">
                <Image
                  src="/images/img14.png"
                  alt="About us illustration"
                  width={600}
                  height={476}
                  className="w-full h-auto rounded-2xl transition-all duration-700 group-hover:scale-105 group-hover:rotate-1"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative group">
              <Image
                src="/images/img15.png"
                alt="Team Illustration"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl transition-all duration-500 border border-gray-100 group-hover:scale-105 group-hover:-rotate-1"
              />
            </div>
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                  Who We Are
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We're a small and focused team with experience in blockchain infrastructure, full-stack development, and open-source tool creation. With a vision of a decentralized financial system driven by fairness & access, we aim to craft solutions that benefit people everywhere.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our lightweight and intuitive tools are built with real products (and the EVM) in mind. We understand builders, and we strive to simplify complexity — without compromising security or control.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                  Our Vision
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We believe in financial systems that transcend local, geographical, and societal limitations. Our mission is to enable digital money to function and scale on the global level — for all. Not just "users" but builders, too. And that's our focus: support the next stage where DeFi means better tools, better UX, and better products.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We want a future where everyone — builder, end user, citizen — can access open financial systems. Trustless, inclusive, and resilient — this is a core piece of that foundation.
                </p>
              </div>
            </div>
            <div className="relative order-1 lg:order-2 group">
              <Image
                src="/images/img16.png"
                alt="Target Illustration"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl transition-all duration-500 border border-gray-100 group-hover:scale-105 group-hover:rotate-1"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Meet Our Team
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Mark */}
            <div className="bg-white rounded-2xl border border-gray-100 transition-all duration-300 overflow-hidden hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="p-8">
                <div className="flex items-center space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src="/images/foto1.png"
                        alt="Mark"
                        width={80}
                        height={80}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Mark</h3>
                    <p className="text-blue-600 font-medium">Founder & Chairman</p>
                  </div>
                </div>
                <p className="mt-6 text-gray-600 leading-relaxed">
                  Mark brings strong expertise in finance, data science, and blockchain strategy. His experience spans DeFi, DEXs, CEXs, and financial market analysis, with a focus on risk, compliance, and optimization.
                </p>
              </div>
            </div>

            {/* Bryan */}
            <div className="bg-white rounded-2xl border border-gray-100 transition-all duration-300 overflow-hidden hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="p-8">
                <div className="flex items-center space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src="/images/foto2.png"
                        alt="Bryan"
                        width={120}
                        height={120}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Bryan</h3>
                    <p className="text-blue-600 font-medium">Chief Operating Officer</p>
                  </div>
                </div>
                <p className="mt-6 text-gray-600 leading-relaxed">
                  Bryan manages day-to-day operations and product rollout. He brings over 5 years of experience in fintech, tech startups, and operational leadership, ensuring smooth execution across teams.
                </p>
              </div>
            </div>

            {/* Rishab Singhvi */}
            <div className="bg-white rounded-2xl border border-gray-100 transition-all duration-300 overflow-hidden hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="p-8">
                <div className="flex items-center space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src="/images/foto3.png"
                        alt="Rishab Singhvi"
                        width={120}
                        height={120}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Rishab Singhvi</h3>
                    <p className="text-blue-600 font-medium">Chief Strategy Officer</p>
                  </div>
                </div>
                <p className="mt-6 text-gray-600 leading-relaxed">
                  Rishab leads GBPC's strategic direction and growth. With a background in product management and business development, he specializes in Web3 strategy, partnerships, and ecosystem expansion.
                </p>
              </div>
            </div>

            {/* Oscar */}
            <div className="bg-white rounded-2xl border border-gray-100 transition-all duration-300 overflow-hidden hover:scale-105 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="p-8">
                <div className="flex items-center space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src="/images/foto4.png"
                        alt="Oscar Pirali"
                        width={120}
                        height={120}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Oscar Pirali</h3>
                    <p className="text-blue-600 font-medium">Marketing</p>
                  </div>
                </div>
                <p className="mt-6 text-gray-600 leading-relaxed">
                  Oscar leads GBPC's marketing, brand, and community initiatives. With a background in digital strategy, business growth, and DeFi-focused marketing, he specializes in public engagement and driving adoption in the Web3 space.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
