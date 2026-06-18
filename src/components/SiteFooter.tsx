import React from 'react';
import { Heart, Globe, MessageCircle, Tv, Mail, Rocket } from 'lucide-react';

const COLORS = ['#EF4444','#F97316','#EAB308','#22C55E','#3B82F6','#A855F7'];

const SiteFooter: React.FC = () => (
  <footer id="contact" className="bg-gray-900 pt-14 pb-8">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <span className="text-2xl font-black" style={{ fontFamily: "'Nunito',sans-serif" }}>
              {'Kidrove'.split('').map((ch, i) => (
                <span key={i} style={{ color: COLORS[i % COLORS.length] }}>{ch}</span>
              ))}
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Inspiring the next generation of innovators through world-class kids' activities.
          </p>
          <div className="flex gap-2 mt-5">
            {[Globe, MessageCircle, Tv, Mail].map((Icon, i) => (
              <button key={i} className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-teal-600 hover:text-white transition-colors">
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Links */}
        {[
          { title: 'Activities', links: ['Find Activities', 'Summer Camps', 'Afterschool', 'Outdoor'] },
          { title: 'Company',    links: ['About Us', 'Blog', 'Careers', 'Press'] },
          { title: 'Support',    links: ['Help Center', 'FAQ', 'Privacy Policy', 'Terms'] },
        ].map(col => (
          <div key={col.title}>
            <h4 className="text-white font-black text-sm mb-4 uppercase tracking-wider" style={{ fontFamily: "'Nunito',sans-serif" }}>
              {col.title}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {col.links.map(l => (
                <li key={l}>
                  <button className="text-sm text-gray-400 hover:text-teal-400 transition-colors">{l}</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
        <p>© 2026 Kidrove. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-orange-400 fill-orange-400 mx-0.5" /> for young learners
        </p>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
