import Image from 'next/image';
import Link from 'next/link';

export default function Fees() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-white min-h-[60vh] flex items-center">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-800 mb-8 leading-tight">
                Fees
              </h1>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="relative group">
                <Image
                  src="/images/img11.png"
                  alt="Fees illustration"
                  width={600}
                  height={400}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fees Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left column - Fee Grid */}
            <div className="space-y-6 animate-fade-in-up">
              {/* Fee Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Minimum Threshold */}
                <div className="group bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500">
                  <div className="text-center">
                    <div className="text-sm font-medium text-slate-600 mb-4">
                      Minimum GBPC Token Purchase or Redemption Threshold
                    </div>
                    <div className="text-3xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">
                      100,000 GBP
                    </div>
                  </div>
                </div>

                {/* Acquisition Fee */}
                <div className="group bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500 animation-delay-100">
                  <div className="text-center">
                    <div className="text-sm font-medium text-slate-600 mb-4">
                      Acquisition Fee
                    </div>
                    <div className="text-3xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">
                      0.1%
                    </div>
                  </div>
                </div>
              </div>

              {/* Redemption Fee - Full Width */}
              <div className="group bg-gradient-to-r from-blue-50 to-white p-8 rounded-2xl border border-blue-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500 animation-delay-200">
                <div className="text-center">
                  <div className="text-sm font-medium text-slate-600 mb-4">
                    Redemption Fee
                  </div>
                  <div className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">
                    The greater of $1,000 or 0.1%
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - Verification Fee */}
            <div className="animate-fade-in-up animation-delay-300">
              <div className="bg-gradient-to-br from-slate-50 to-white p-8 md:p-10 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-500 h-full">
                <div className="text-center mb-8">
                  <div className="text-lg font-medium text-slate-600 mb-4">
                    Verification Fee
                  </div>
                  <div className="text-3xl font-bold text-slate-800 mb-6">
                    150 GBP in GBPC
                  </div>
                </div>

                <div className="space-y-6 text-slate-600 leading-relaxed">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p>
                      This fee is non-refundable but may be credited toward your redemption. The verification fee ensures that only serious applicants are processed and helps offset a portion of the costs associated with executing a thorough verification process. GBPC reserves the right to approve or decline accounts at its sole discretion.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p>
                      By submitting your verification request, you acknowledge that the 150 GBP deposit is non-refundable. Please review the terms carefully before proceeding.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Button */}
          <div className="text-center mt-16 animate-fade-in-up animation-delay-400">
            <Link
              href="/contact"
              className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white px-10 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center"
            >
              Contact us
              <i className="bi bi-arrow-right ml-2 group-hover:translate-x-1 transition-transform duration-300"></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
