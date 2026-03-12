import { Mail, MapPin, Phone, Clock, MessageSquare, ShieldCheck, Globe, Zap, Terminal } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fcfcfd] py-24 px-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-50/50 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-6xl mx-auto">
        {/* Header Section - Focusing on "Syncing" Logic */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-[11px] font-black tracking-[0.2em] text-blue-700 uppercase bg-blue-50 border border-blue-100 rounded-full backdrop-blur-sm">
            <Zap size={12} className="fill-blue-700" /> System Initialization
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter">
            Sync Your <span className="text-blue-600">Logic</span> With Ours.
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Ready to accelerate your technical velocity? Reach out to our 
            <span className="text-slate-900 font-bold"> Glasgow Strategic Hub</span> to translate your complex vision into high-performance code.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-start">
          
          {/* Technical Channels (Left Side) */}
          <div className="md:col-span-5 space-y-6">
            <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className="flex gap-6 items-start">
                <div className="p-4 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-100 group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Direct Uplink</h3>
                  <p className="text-lg font-bold text-slate-900">info@flashlogic.uk</p>
                  <p className="text-xs text-slate-500 mt-1 italic font-medium">Average Response Latency: &lt; 2h</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className="flex gap-6 items-start">
                <div className="p-4 bg-slate-900 rounded-2xl text-white shadow-lg shadow-slate-100 group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Physical Logic Center</h3>
                  <p className="text-[14px] font-bold text-slate-900 leading-relaxed">
                    Office 1510, 3 Fitzroy Place, <br />
                    1/1 Sauchiehall Street, Finnieston, <br />
                    Glasgow, G3 7RH, Scotland.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform">
                  <Terminal size={80} />
               </div>
               <div className="relative z-10">
                  <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-4">Operational Window</h3>
                  <div className="space-y-3 text-sm font-medium">
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-slate-400">Mon — Fri</span>
                      <span>09:00 — 18:00 (GMT)</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-slate-400">Weekend</span>
                      <span className="text-blue-400 font-bold tracking-tight">Critical Hotfix Support</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Consultation Protocol Form (Right Side) */}
          <div className="md:col-span-7 bg-white border border-slate-100 rounded-[3rem] p-10 md:p-14 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-purple-500"></div>
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <MessageSquare size={20} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Initialize Inquiry</h2>
            </div>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity</label>
                  <input type="text" placeholder="Full Name" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Corporate Endpoint</label>
                  <input type="email" placeholder="Email Address" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none font-medium" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Logical Scope / Requirements</label>
                <textarea rows={4} placeholder="Describe the technical challenges or architecture you wish to build..." className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none font-medium"></textarea>
              </div>

              <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-900 hover:shadow-xl transition-all active:scale-[0.98] shadow-lg shadow-blue-100">
                Execute Consultation Request
              </button>

              <div className="flex items-center justify-center gap-2 pt-4 text-[9px] text-slate-400 font-bold uppercase tracking-[0.1em]">
                <ShieldCheck size={14} className="text-green-500" />
                Protected by FlashLogic Encryption Protocol
              </div>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}