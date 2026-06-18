import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const WS_FAQS = [
  { q:'Do I need any prior experience?',          a:'No prior experience is needed at all! This workshop is designed from scratch for complete beginners aged 8–14. Our instructors guide every step of the way.' },
  { q:'What equipment or devices are required?',   a:'All you need is a laptop or desktop, a stable internet connection, and a webcam/mic for live Zoom sessions. No special hardware required.' },
  { q:'Will there be a certificate?',              a:'Yes! Every participant who completes the workshop receives an official Kidrove Certificate of Completion.' },
  { q:'What if my child misses a session?',        a:'All live sessions are recorded and shared within 24 hours so your child can catch up at their own pace.' },
];

const WorkshopFAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="ws-faq" className="py-16 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-block bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
            💬 Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900" style={{ fontFamily:"'Nunito',sans-serif" }}>
            Frequently Asked Questions
          </h2>
          <div className="w-14 h-1.5 bg-teal-400 rounded-full mx-auto mt-3" />
        </div>
        <div className="flex flex-col gap-3">
          {WS_FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i}
                className={`rounded-2xl border overflow-hidden transition-all duration-200 ${isOpen ? 'border-teal-300 shadow-md' : 'border-gray-200 hover:border-teal-200'}`}>
                <button id={`ws-faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left gap-3">
                  <span className={`text-sm font-bold ${isOpen ? 'text-teal-700' : 'text-gray-800'}`}>{faq.q}</span>
                  <div className={`w-7 h-7 flex-shrink-0 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>
                <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: isOpen ? '160px' : '0px' }}>
                  <p className="px-5 pb-4 text-xs text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkshopFAQ;
