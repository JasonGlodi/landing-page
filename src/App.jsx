import React from "react";
import {
  Heart,
  Shield,
  Users,
  Stethoscope,
  Activity,
  Clock,
} from "lucide-react";

function App() {
  const services = [
    {
      name: "Patient Portal",
      description:
        "Get instant answers to your health questions and connect with AI-powered virtual assistants 24/7. Our Patient Chatbot Portal offers quick, intelligent, and confidential support to guide you through symptoms, appointments, and more.",
      url: "https://patient-chatbot.vercel.app/",
    },
    {
      name: "Blood Bank Management",
      description:
        "Efficiently manage blood inventory, donor registration, requests, and supply tracking with our advanced Blood Bank Management System. Built for hospitals and blood centers, this tool ensures timely access to lifesaving resources while maintaining compliance and security.",
      url: "https://dgh-bloodbankstore.vercel.app/",
    },
    {
      name: "EcoHealth",
      description:
        "Access your medical dashboard anytime, anywhere. Schedule consultations, review lab results, chat with doctors, and manage prescriptions—all from a secure and intuitive platform designed for seamless care delivery.",
      url: "https://ecohealth-dgh.vercel.app/",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-600">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-blue-400/20 rounded-full blur-lg animate-bounce"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="flex justify-center space-x-8 mb-8 opacity-80">
            <div className="animate-bounce">
              <Heart className="w-8 h-8 text-cyan-300" />
            </div>
            <div className="animate-bounce delay-300">
              <Stethoscope className="w-8 h-8 text-blue-300" />
            </div>
            <div className="animate-bounce delay-500">
              <Activity className="w-8 h-8 text-cyan-300" />
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
              DGH-
            </span>
            <span className="text-5xl md:text-6xl">CENTER</span>
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8 leading-relaxed">
            Revolutionary healthcare at your fingertips. Secure, accessible, and
            designed for the modern world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#services"
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-full shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105"
            >
              <span className="relative z-10">Explore Services</span>
            </a>

            <a
              href="#about"
              className="px-8 py-4 border-2 border-cyan-300 text-cyan-300 font-bold rounded-full hover:bg-cyan-300 hover:text-blue-900 transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex justify-center items-center space-x-8 text-blue-200">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span className="text-sm">HIPAA Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span className="text-sm">10k+ Patients</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span className="text-sm">24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive healthcare solutions designed to meet all your
              medical needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="relative z-10">
                  <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    <Stethoscope className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {service.name}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <a
                    href={service.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-cyan-600 transition-colors duration-300"
                  >
                    Learn More
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black text-white mb-8">
                About{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                  EchoCare
                </span>
              </h2>

              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                EchoCare Health revolutionizes healthcare delivery through
                innovative digital solutions. We're bridging the gap between
                patients and certified medical professionals.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      Secure & Private
                    </h3>
                    <p className="text-blue-200 text-sm">
                      HIPAA compliant platform
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      Expert Network
                    </h3>
                    <p className="text-blue-200 text-sm">
                      Certified professionals
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 rounded-3xl p-8 backdrop-blur-sm border border-white/20">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    ["5k+", "Happy Patients"],
                    ["200+", "Medical Professionals"],
                    ["24/7", "Support Available"],
                    ["99.9%", "Uptime Guarantee"],
                  ].map(([value, label], i) => (
                    <div key={i} className="text-center">
                      <div className="text-4xl font-black text-cyan-300 mb-2">
                        {value}
                      </div>
                      <div className="text-blue-200 text-sm">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
