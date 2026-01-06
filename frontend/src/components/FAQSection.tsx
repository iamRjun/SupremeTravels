// src/components/FAQSection.tsx
import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const FAQSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Can I book a ticket online?",
      answer:
        "Yes! You can book tickets online through our website or mobile app. Just select your route, date, and seats, then complete the payment securely.",
    },
    {
      question: "Does the bus make stops along the way?",
      answer:
        "Our intercity buses make scheduled stops at designated stations for passenger convenience and crew changes. You can view the complete route with stops during booking.",
    },
    {
      question: "Are there discounts for children, seniors, and students?",
      answer:
        "Yes, we offer special discounts: 50% for children (5-12 years), 30% for seniors (60+), and 20% for students with valid ID. These discounts apply to base fare only.",
    },
    {
      question: "How can I return or exchange a ticket?",
      answer:
        "Tickets can be canceled or modified up to 24 hours before departure through your account. Refunds are processed within 5-7 business days. Some tickets may have cancellation fees.",
    },
    {
      question: "What amenities are available on the bus?",
      answer:
        "All our buses are equipped with free WiFi, charging ports, comfortable reclining seats, climate control, and clean restrooms. Some premium routes also offer entertainment systems.",
    },
    {
      question: "How early should I arrive before departure?",
      answer:
        "We recommend arriving at least 30 minutes before departure. Boarding begins 20 minutes before and closes 5 minutes before scheduled departure time.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4">
            <HelpCircle className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="text-blue-600">QUESTIONS & ANSWERS</span>
          </h2>
          <p className="text-xl text-gray-600">
            POPULAR QUESTIONS ABOUT TRANSFERS
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden hover:border-blue-300 transition-colors"
            >
              <button
                className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-blue-50 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex items-start">
                  <span className="text-blue-600 font-semibold mr-3">
                    Q{index + 1}:
                  </span>
                  <span className="text-lg font-medium text-gray-900">
                    {faq.question}
                  </span>
                </div>
                {activeIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>

              {activeIndex === index && (
                <div className="px-6 pb-6 pt-2 bg-blue-50 border-t border-blue-100">
                  <div className="flex">
                    <span className="text-green-600 font-semibold mr-3">
                      A:
                    </span>
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Help */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-gray-50 rounded-xl p-6">
            <p className="text-gray-700 mb-4">
              Can't find what you're looking for?
            </p>
            <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
