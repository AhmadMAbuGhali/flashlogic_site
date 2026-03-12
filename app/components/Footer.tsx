import Link from 'next/link';
import { Mail, MapPin, Building2, Linkedin, ExternalLink, ShieldCheck, PhoneCall, MessageSquare } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative bg-[#020617] text-slate-400 py-16 px-6 border-t border-slate-800/50 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-600/5 blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-slate-800/60 pb-12 relative z-10">
        
        {/* Column 1: Brand & Identity */}
        <div className="space-y-6">
          <h3 className="text-white font-black text-2xl tracking-tighter">
            FLASH<span className="text-blue-500">LOGIC</span>
          </h3>
          <p className="text-[13px] leading-relaxed font-medium">
            Next-generation software engineering consultancy. Empowering global enterprises with cutting-edge digital solutions and technical excellence.
          </p>
          <div className="flex gap-4">
            <Link href="https://linkedin.com" target="_blank" className="p-2 bg-slate-800/40 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300">
              <Linkedin size={18} />
            </Link>
          </div>
        </div>

        {/* Column 2: Legal Compliance */}
        <div className="space-y-5 text-sm">
          <h4 className="text-white font-bold uppercase tracking-[0.2em] text-[10px]">Legal & Compliance</h4>
          <nav className="flex flex-col gap-3">
            <Link href="/terms" className="hover:text-white transition-all flex items-center gap-2 group">
              Terms of Service <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/privacy" className="hover:text-white transition-all flex items-center gap-2 group">
              Privacy Policy <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/refund" className="hover:text-white transition-all flex items-center gap-2 group">
              Refund Policy <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </nav>
        </div>

        {/* Column 3: Contact Channels */}
        <div className="space-y-5 text-sm">
          <h4 className="text-white font-bold uppercase tracking-[0.2em] text-[10px]">Support & Contact</h4>
          <nav className="flex flex-col gap-4">
            <Link href="/contact" className="flex items-center gap-3 text-blue-400 font-bold hover:text-white transition-colors group">
               <MessageSquare size={18} className="group-hover:rotate-12 transition-transform" />
               <span>Contact Our Team</span>
            </Link>
            <div className="space-y-3">
                <a href="mailto:info@flashlogic.uk" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail size={16} className="text-blue-500" />
                  <span>info@flashlogic.uk</span>
                </a>
                <div className="flex items-center gap-3">
                  <PhoneCall size={16} className="text-blue-500" />
                  <span className="text-[11px] font-bold uppercase tracking-widest">Inquiry Line Active</span>
                </div>
            </div>
          </nav>
        </div>

        {/* Column 4: Physical Presence (Updated to Glasgow) */}
        <div className="space-y-5 text-sm">
          <h4 className="text-white font-bold uppercase tracking-[0.2em] text-[10px]">Global Headquarters</h4>
          <div className="flex gap-3 items-start">
            <MapPin size={18} className="text-blue-500 shrink-0" />
            <p className="text-[13px] leading-relaxed text-slate-300">
              Office 1510, 3 Fitzroy Place, 1/1 Sauchiehall Street, <br />
              Finnieston, Glasgow Central, G3 7RH, UK
            </p>
          </div>
          <div className="flex gap-3 items-center p-3 bg-blue-500/5 rounded-xl border border-blue-500/10 mt-2">
            <Building2 size={18} className="text-blue-500 shrink-0" />
            <p className="font-bold text-slate-300 text-[11px]">CRN: SC882060</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar (Updated to Scotland) */}
      <div className="max-w-7xl mx-auto mt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.15em] font-bold">
        <div className="flex flex-col md:flex-row items-center gap-4">
            <p>© {currentYear} FLASHLOGIC LTD. Registered in Scotland.</p>
            <div className="hidden md:block w-1 h-1 bg-slate-700 rounded-full"></div>
            <div className="flex items-center gap-2 text-blue-400">
              <ShieldCheck size={14} />
              <span>HMRC COMPLIANT</span>
            </div>
        </div>
        
        <div className="flex items-center gap-2 text-green-500 bg-green-500/5 px-3 py-1 rounded-full border border-green-500/10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          All Systems Operational
        </div>
      </div>
    </footer>
  );
}