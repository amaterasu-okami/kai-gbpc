'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function BugBounty() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bugFound: '',
    whichFound: '',
    whichProduct: '',
    riskLevel: 5,
    bugReportSummary: '',
    stepsNeeded: '',
    impact: '',
    file: null as File | null
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'file') {
      const fileInput = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: fileInput.files ? fileInput.files[0] : null
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'range' ? parseInt(value) : value
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Bug bounty form submitted:', formData);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-white min-h-[60vh] flex items-center">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-8 leading-tight">
                Bug Bounty Program
              </h1>
              <p className="text-lg text-slate-600 mb-8">
                Help us improve GBPC's security by reporting vulnerabilities responsibly.
              </p>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="relative group">
                <Image
                  src="/images/img8.png"
                  alt="Bug Bounty illustration"
                  width={600}
                  height={400}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bug Report Form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-r from-blue-50 to-white p-8 md:p-12 rounded-3xl border border-blue-100">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Submit Bug Report</h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-700 font-semibold mb-3">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-3">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your email address"
                    required
                  />
                </div>
              </div>

              {/* Bug Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-700 font-semibold mb-3">Bug Found</label>
                  <input
                    type="text"
                    name="bugFound"
                    value={formData.bugFound}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Brief description of the bug"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-3">Where Found</label>
                  <input
                    type="text"
                    name="whichFound"
                    value={formData.whichFound}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Location or page where bug was found"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-3">Which Product</label>
                <input
                  type="text"
                  name="whichProduct"
                  value={formData.whichProduct}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Specify the GBPC product affected"
                  required
                />
              </div>

              {/* Risk Level */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3">
                  Risk Level: {formData.riskLevel}/10
                </label>
                <input
                  type="range"
                  name="riskLevel"
                  min="1"
                  max="10"
                  value={formData.riskLevel}
                  onChange={handleInputChange}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-sm text-slate-500 mt-2">
                  <span>Low Risk</span>
                  <span>High Risk</span>
                </div>
              </div>

              {/* Detailed Information */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3">Bug Report Summary</label>
                <textarea
                  name="bugReportSummary"
                  value={formData.bugReportSummary}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Provide a detailed summary of the bug"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-3">Steps to Reproduce</label>
                <textarea
                  name="stepsNeeded"
                  value={formData.stepsNeeded}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="List the steps needed to reproduce this bug"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-3">Impact Assessment</label>
                <textarea
                  name="impact"
                  value={formData.impact}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Describe the potential impact of this bug"
                  required
                />
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3">Attach Files (Optional)</label>
                <input
                  type="file"
                  name="file"
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  accept=".jpg,.jpeg,.png,.gif,.pdf,.txt,.doc,.docx"
                />
              </div>

              {/* Submit Button */}
              <div className="text-center pt-6">
                <button
                  type="submit"
                  className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white px-12 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Submit Bug Report
                  <i className="bi bi-arrow-right ml-2 group-hover:translate-x-1 transition-transform duration-300"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Guidelines Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center animate-fade-in-up">
            Bug Bounty Guidelines
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Do's */}
            <div className="bg-white p-8 rounded-2xl border border-green-200 animate-fade-in-up">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                  <i className="bi bi-check-lg text-white text-sm"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Do's</h3>
              </div>

              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-2">
                  <i className="bi bi-dot text-green-500 text-xl flex-shrink-0"></i>
                  <span>Report vulnerabilities responsibly</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="bi bi-dot text-green-500 text-xl flex-shrink-0"></i>
                  <span>Provide detailed reproduction steps</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="bi bi-dot text-green-500 text-xl flex-shrink-0"></i>
                  <span>Allow reasonable time for fixes</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="bi bi-dot text-green-500 text-xl flex-shrink-0"></i>
                  <span>Test on staging environments when possible</span>
                </li>
              </ul>
            </div>

            {/* Don'ts */}
            <div className="bg-white p-8 rounded-2xl border border-red-200 animate-fade-in-up animation-delay-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center">
                  <i className="bi bi-x-lg text-white text-sm"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Don'ts</h3>
              </div>

              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-2">
                  <i className="bi bi-dot text-red-500 text-xl flex-shrink-0"></i>
                  <span>Access or modify user data</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="bi bi-dot text-red-500 text-xl flex-shrink-0"></i>
                  <span>Perform destructive testing</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="bi bi-dot text-red-500 text-xl flex-shrink-0"></i>
                  <span>Disclose vulnerabilities publicly</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="bi bi-dot text-red-500 text-xl flex-shrink-0"></i>
                  <span>Spam or overwhelm our systems</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
