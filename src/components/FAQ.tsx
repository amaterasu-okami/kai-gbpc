'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

interface FAQProps {
  items: FAQItem[];
}

export default function FAQ({ items }: FAQProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(
    items.findIndex(item => item.defaultOpen) !== -1
      ? items.findIndex(item => item.defaultOpen)
      : null
  );

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-blue-300 shadow-sm hover:shadow-md"
        >
          <button
            className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
            onClick={() => toggleFAQ(index)}
            aria-expanded={activeIndex === index}
          >
            <span className="text-lg font-semibold text-gray-900 pr-4">
              {item.question}
            </span>
            <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
              <i className={`bi ${activeIndex === index ? 'bi-chevron-up' : 'bi-chevron-down'} text-blue-600 text-lg transition-transform duration-300`}></i>
            </span>
          </button>
          <div className={`transition-all duration-300 overflow-hidden ${activeIndex === index
            ? 'max-h-96 opacity-100'
            : 'max-h-0 opacity-0'
            }`}>
            <div className="px-6 pb-5 pt-0">
              <div className="text-gray-600 leading-relaxed border-t border-gray-200 pt-4">
                {item.answer}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
