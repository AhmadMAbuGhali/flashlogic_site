"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Send, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 md:px-16 py-4 bg-white/90 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-[100]">
      
      {/* Logo Section */}
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative w-11 h-11 transition-all duration-500 group-hover:rotate-[360deg]">
          <Image 
            src="/logo.png" 
            alt="FlashLogic Logo" 
            fill
            className="object-contain"
            priority
          />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <span className="text-2xl font-black tracking-tighter text-slate-900 leading-none">
              FLASH<span className="text-blue-600">LOGIC</span>
            </span>
          </div>
          {/* تم تعديل الشعار النصي ليعكس الفخامة الهندسية */}
          <span className="text-[9px] font-black text-blue-600/60 tracking-[0.3em] uppercase mt-1 ml-0.5">
            Engineering Excellence
          </span>
        </div>
      </Link>
      
      {/* Desktop Links with Animated Underline */}
      <div className="hidden md:flex items-center gap-10 text-[13px] font-bold text-slate-500 uppercase tracking-widest">
        {['Home', 'Services', 'About'].map((item) => (
          <Link 
            key={item}
            href={item === 'Home' ? '/' : `#${item.toLowerCase()}`} 
            className="relative hover:text-blue-600 transition-colors group"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      {/* Action Button */}
      <div className="flex items-center gap-5">
        <div className="hidden lg:flex items-center gap-2 text-[10px] font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          OFFICE OPEN
        </div>

        <Link 
          href="mailto:info@flashlogic.uk" 
          className="relative flex items-center gap-2 bg-slate-900 text-white px-7 py-3 rounded-2xl text-[13px] font-bold overflow-hidden group transition-all hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-200"
        >
          {/* Shimmer Effect */}
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
          
          <span className="relative flex items-center gap-2">
            Work With Us <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </span>
        </Link>
        
        {/* Mobile Menu Trigger */}
        <button className="md:hidden text-slate-900 p-2 hover:bg-slate-100 rounded-xl transition-colors">
          <Menu size={26} />
        </button>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </nav>
  );
}