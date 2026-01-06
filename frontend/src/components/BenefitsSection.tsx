// src/components/BenefitsSection.tsx
import React from "react";
import { Wifi, Tv, Coffee, Droplets, Zap, Thermometer } from "lucide-react";

const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "FREE WIFI",
      description:
        "Stay connected throughout your journey with high-speed internet",
    },
    {
      icon: <Tv className="w-8 h-8" />,
      title: "TV ZONE",
      description: "Entertainment system with movies and shows for all ages",
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "HOT DRINKS",
      description: "Complimentary tea, coffee, and other beverages",
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "RESTROOM",
      description: "Clean and hygienic restroom facilities onboard",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "SOCKETS",
      description: "USB and power outlets at every seat",
    },
    {
      icon: <Thermometer className="w-8 h-8" />,
      title: "CLIMATE CONTROL",
      description: "Maintained optimal temperature for comfort",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="text-blue-600">OUR BENEFITS</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            OUR BUSES ARE EQUIPPED WITH COMFORTABLE SEATS AND FACILITIES FOR
            YOUR PLEASANT AND CONVENIENT JOURNEY
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-blue-900 text-white rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-blue-200">Happy Passengers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-200">Daily Trips</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-200">On-time Performance</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
