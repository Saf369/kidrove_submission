import React from 'react';

const OUTCOMES = [
  { emoji:'🤖', title:'Basics of AI Concepts',         desc:'Understand how machines learn, recognize patterns, and make decisions.' },
  { emoji:'🦾', title:'Build Simple Robots',            desc:'Assemble and program beginner-friendly robots using guided kits and simulators.' },
  { emoji:'🧩', title:'Block-Based Coding Logic',       desc:'Write your first programs using visual drag-and-drop coding tools.' },
  { emoji:'🛠️', title:'Project-Based Problem Solving', desc:'Apply skills to real mini-projects and fun engineering challenges each week.' },
  { emoji:'🤝', title:'Teamwork & Presentation',        desc:'Collaborate in groups, share ideas, and present finished projects confidently.' },
  { emoji:'🏆', title:'Certificate of Completion',      desc:'Every participant earns a Kidrove certificate to showcase their achievement.' },
];

const LearningOutcomes: React.FC = () => (
  <section id="ws-outcomes" className="py-16 bg-gray-50">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
          🌟 Curriculum
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900" style={{ fontFamily:"'Nunito',sans-serif" }}>
          What You'll Learn
        </h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
          Six hands-on skills your child will walk away with after just 4 weeks.
        </p>
        <div className="w-14 h-1.5 bg-orange-400 rounded-full mx-auto mt-3" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {OUTCOMES.map((o, i) => (
          <div key={i}
            className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-lg transition-all duration-300 flex gap-4 cursor-pointer">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl ${i % 2 === 0 ? 'bg-teal-50' : 'bg-orange-50'}`}>
              {o.emoji}
            </div>
            <div>
              <h3 className="font-black text-gray-900 text-sm mb-1" style={{ fontFamily:"'Nunito',sans-serif" }}>
                {o.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">{o.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default LearningOutcomes;
