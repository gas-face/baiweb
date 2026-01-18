
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-10000 scale-105 hover:scale-100"
        style={{ backgroundImage: `url('https://picsum.photos/id/453/1920/1080')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-widest text-white uppercase bg-indigo-600 rounded-full">
            重磅活动 · 头版头条
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            THOME <br />
            <span className="text-indigo-400">北美巡演 2024</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
            这个夏天，THOME 携手世界顶尖艺术家开启北美艺术巡演。从纽约到洛杉矶，见证一场跨越文化与潮流的感官盛宴。
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-indigo-600 hover:text-white transition-all transform hover:-translate-y-1">
              立即预约
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-lg hover:border-white transition-all backdrop-blur-sm">
              了解详情
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
