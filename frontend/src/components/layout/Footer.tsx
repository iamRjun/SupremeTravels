// src/components/layout/Footer.tsx
import React from "react";
import { MapPin, Phone, Mail, Shield, Bus } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info - Like your TOURIX */}
          <div>
            <div className="flex items-center mb-4">
              <Bus className="w-8 h-8 text-blue-400 mr-2" />
              <div>
                <div className="text-xl font-bold">TOURIX</div>
                <div className="text-sm text-gray-300">BIG TRANSFER</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Your reliable partner for comfortable and safe bus travel across
              Europe.
            </p>
            <div className="flex items-center text-gray-300 mb-2">
              <MapPin className="w-5 h-5 mr-2" />
              <span>256TH NORTH NEUSVILL AVENUE, 18302, USA</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Phone className="w-5 h-5 mr-2" />
              <span>0-800-525-00-250</span>
            </div>
          </div>

          {/* Quick Links - Like your EXPLORE section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">EXPLORE</h3>
            <ul className="space-y-2">
              {["Articles", "Products", "FAQ", "Gallery"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition"
                  >
                    → {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information - Like your INFORMATION section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">INFORMATION</h3>
            <ul className="space-y-2">
              {[
                "Payments",
                "Delivery",
                "Terms and Conditions",
                "Working Hours",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition"
                  >
                    → {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Section - Like your safety message */}
          <div>
            <div className="flex items-center mb-4">
              <Shield className="w-6 h-6 text-green-400 mr-2" />
              <h3 className="text-lg font-semibold">SAFE TRAVELS</h3>
            </div>
            <p className="text-gray-300 mb-4">
              CARING ABOUT YOUR SAFETY WITH PROFESSIONAL DRIVERS AND MODERN
              BUSES
            </p>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-sm text-gray-300">Need help?</div>
              <a
                href="mailto:support@tourix.com"
                className="flex items-center text-blue-300 hover:text-blue-100"
              >
                <Mail className="w-4 h-4 mr-2" />
                support@tourix.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © 2025 TOURIX BIG TRANSFER. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-400 hover:text-white text-sm"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
