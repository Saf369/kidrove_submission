import React from 'react';
import robotVid from '../assets/Create_a_short_looping_D_anim.mp4';

const Hero: React.FC = () => {
  const scroll = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative w-full flex flex-col items-center justify-center text-center px-4 pt-20 pb-32 sm:pt-28 sm:pb-40 overflow-hidden" style={{ backgroundColor: '#DCEDD6' }}>
      <h1 className="text-3xl sm:text-5xl lg:text-6xl text-teal-900 leading-tight mb-4 tracking-wide relative z-10"
        style={{ fontFamily: "'Fredoka One', cursive", textShadow: "2px 2px 0px rgba(255,255,255,0.4)" }}>
        AI &amp; Robotics Summer Workshop
      </h1>
      <p className="text-teal-800 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8 font-medium relative z-10">
        A fun, hands-on summer program where kids learn the basics of artificial intelligence and robotics through games, projects, and live online sessions.
      </p>
      <button
        onClick={() => scroll('ws-register')}
        className="px-8 py-3.5 bg-teal-600 text-white font-black text-base rounded-full shadow-lg hover:shadow-xl hover:bg-teal-700 hover:-translate-y-0.5 active:scale-95 transition-all relative z-10"
        style={{ fontFamily:"'Nunito',sans-serif" }}>
        Enroll Now 🚀
      </button>

      {/* Video Animation */}
      <div className="absolute bottom-[-20px] right-[-20px] sm:bottom-8 sm:right-12 w-64 sm:w-80 md:w-[28rem] lg:w-[32rem] z-0">
        <div className="w-full h-full bg-white/60 backdrop-blur-lg rounded-[2.5rem] p-4 shadow-2xl border-4 border-white/80 flex items-center justify-center transform sm:rotate-3 hover:rotate-0 transition-all duration-500">
          <video 
            src={robotVid} 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-contain pointer-events-none mix-blend-multiply rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
