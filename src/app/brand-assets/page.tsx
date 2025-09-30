import Image from 'next/image';

export default function BrandAssets() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-white min-h-[60vh] flex items-center">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-8 leading-tight">
                Brand Assets
              </h1>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="relative group">
                <Image
                  src="/images/img_ba.png"
                  alt="Brand Assets illustration"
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
              These guidelines provide the correct way for individuals and organizations to use our brand assets, logos, and messaging. Any usage must be in compliance with our official branding rules, and permission must be granted where necessary.
            </p>
            <p className="text-slate-700 text-lg leading-relaxed">
              Our brand identity is built on clarity, trust, and accessibility. The light blue and white palette reflects our commitment to creating a digital currency experience that is clean, modern, and user-focused.
            </p>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center animate-fade-in-up">
            Downloads
          </h2>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Logo 1 */}
            <div className="group text-center animate-fade-in-up">
              <div className="bg-white p-12 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-500 mb-8 group-hover:-translate-y-2">
                <Image
                  src="/images/img_ba_logo1.png"
                  alt="GBPC Logo 1"
                  width={200}
                  height={200}
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="flex gap-4 justify-center">
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300">
                  Download SVG
                </button>
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300">
                  Download PNG
                </button>
              </div>
            </div>

            {/* Logo 2 */}
            <div className="group text-center animate-fade-in-up animation-delay-200">
              <div className="bg-white p-12 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-500 mb-8 group-hover:-translate-y-2">
                <Image
                  src="/images/img_ba_logo2.png"
                  alt="GBPC Logo 2"
                  width={200}
                  height={200}
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="flex gap-4 justify-center">
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300">
                  Download SVG
                </button>
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300">
                  Download PNG
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Usage Guidelines Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center animate-fade-in-up">
            Usage Guidelines
          </h2>

          <div className="space-y-8">
            {/* Guideline Cards */}
            <div className="bg-gradient-to-r from-green-50 to-white p-8 rounded-2xl border border-green-200 animate-fade-in-up">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-check-lg text-white text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">Approved Usage</h3>
                  <p className="text-slate-600">Use our logos in editorial content, news articles, and educational materials when discussing GBPC.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-white p-8 rounded-2xl border border-red-200 animate-fade-in-up animation-delay-200">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-x-lg text-white text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">Restricted Usage</h3>
                  <p className="text-slate-600">Do not modify, distort, or alter our logos in any way. Do not use our branding to promote unrelated products.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-white p-8 rounded-2xl border border-blue-200 animate-fade-in-up animation-delay-400">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="bi bi-info-lg text-white text-sm"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">Permission Required</h3>
                  <p className="text-slate-600">Commercial usage, partnerships, and integration projects require prior written approval from GBPC.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}