import Image from 'next/image';

export default function DataProtection() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-white min-h-[60vh] flex items-center">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-8 leading-tight">
                Data Protection
              </h1>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="relative group">
                <Image
                  src="/images/img_dp.png"
                  alt="Data Protection illustration"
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
          <div className="bg-gradient-to-r from-blue-50 to-white p-8 md:p-12 rounded-3xl border border-blue-100 animate-fade-in-up">
            <p className="text-slate-700 text-lg leading-relaxed">
              At GBPC, your security is our highest priority. We are dedicated to safeguarding your personal information and ensuring the integrity of your account. To do so, we have integrated a comprehensive suite of security measures designed to protect against risks like fraud, hacking, phishing, and identity theft. Our approach is built to offer you peace of mind, knowing that your account is secure and protected from any unauthorized access or vulnerabilities. With our advanced security protocols in place, you can trust that your data is safe and your account remains fully protected.
            </p>
          </div>
        </div>
      </section>

      {/* Account Registration & Login Security */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-12 animate-fade-in-up">
            Account Registration & Login Security
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "1.png",
                title: "Email Verification",
                description: "This helps prevent unauthorized access, ensures the accuracy of user-provided data, and protects against fraudulent or malicious account creation."
              },
              {
                icon: "2.png",
                title: "Two-Factor Authentication (2FA)",
                description: "Upon registration, 2FA is required for enhanced security, using token-based systems like Google Authenticator. This will also be required for each subsequent login."
              },
              {
                icon: "3.png",
                title: "Password Strength",
                description: "We enforce strict password standards, ensuring a minimum length and complexity to protect your account."
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`group bg-white p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500 animate-fade-in-up`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-slate-800">{item.title}</h3>
                  <Image
                    src={`/images/icon/${item.icon}`}
                    alt={item.title}
                    width={35}
                    height={35}
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* While Using the Platform */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-12 animate-fade-in-up">
            While Using the Platform
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "4.png",
                title: "Mandatory 2FA",
                description: "For ongoing account protection, 2FA is required after registration, as well as for every login."
              },
              {
                icon: "5.png",
                title: "Multi-Factor Authentication (MFA)",
                description: "To complete high-risk actions like redeeming, withdrawing, depositing, or acquiring assets, MFA must be enabled and verified."
              },
              {
                icon: "6.png",
                title: "Session Timeout",
                description: "For added security, your session will automatically end after 5 minutes of inactivity unless manually adjusted by your account settings."
              },
              {
                icon: "7.png",
                title: "Password Changes",
                description: "Changing your password triggers a 5-day security review and hold on your account to prevent unauthorized access."
              },
              {
                icon: "8.png",
                title: "Transaction Confirmations",
                description: "Email notifications will be sent to confirm all deposit and redemption activities for added security."
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`group bg-white p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500 animate-fade-in-up`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-slate-800">{item.title}</h3>
                  <Image
                    src={`/images/icon/${item.icon}`}
                    alt={item.title}
                    width={35}
                    height={35}
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Security */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-12 animate-fade-in-up">
            API Security
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "9.png",
                title: "API Permissions",
                description: "Advanced permissions are in place for API key management, ensuring only authorized actions are allowed."
              },
              {
                icon: "10.png",
                title: "API Key Creation & Management",
                description: "To create or modify API keys, 2FA/MFA verification is required."
              },
              {
                icon: "11.png",
                title: "API Key Email Verification",
                description: "A confirmation email with a verification code will be sent to validate the activation of any API keys on your account."
              },
              {
                icon: "12.png",
                title: "Account Activity Monitoring",
                description: "You will receive an email notification with login details (time, IP address, and device used). If you suspect malicious activity, the email will include a link to freeze your account immediately."
              },
              {
                icon: "13.png",
                title: "Address Validation",
                description: "Cryptocurrency addresses are validated to prevent incorrect addresses and blockchain combinations, ensuring safe transactions."
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`group bg-white p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-2 transition-all duration-500 animate-fade-in-up`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-slate-800">{item.title}</h3>
                  <Image
                    src={`/images/icon/${item.icon}`}
                    alt={item.title}
                    width={35}
                    height={35}
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
