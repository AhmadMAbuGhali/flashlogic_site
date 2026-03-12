import { ShieldCheck, Lock, Eye, Scale, Mail, Database, Zap } from 'lucide-react';

export default function PrivacyPolicy() {
  const lastUpdated = "March 12, 2026"; 

  return (
    <main className="min-h-screen bg-[#f8fafc] py-24 px-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-50/50 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-200/60 relative">
        
        {/* Header Section - Logical Security Theme */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12 pb-8 border-b border-slate-100">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <ShieldCheck size={36} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight italic">Privacy Protocol</h1>
            <p className="text-[13px] text-blue-600 font-bold tracking-[0.2em] uppercase mt-1">
              FlashLogic LTD • Data Sovereignty Office
            </p>
          </div>
          <div className="md:ml-auto text-right">
             <span className="text-[11px] font-black text-slate-400 block uppercase tracking-widest">Protocol Version 2.4</span>
             <span className="text-xs text-slate-500 font-medium">Last Sync: {lastUpdated}</span>
          </div>
        </div>

        {/* Content Section */}
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-10">
          
          <div className="bg-slate-900 p-8 rounded-[2rem] text-slate-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12">
                <Zap size={120} />
            </div>
            <p className="m-0 text-[15px] leading-relaxed relative z-10">
              At <strong className="text-white">FlashLogic LTD</strong> (Company No: SC882060), we treat your data as high-integrity code. Our privacy framework is engineered to satisfy the <strong className="text-blue-400">UK Data Protection Act 2018</strong> and <strong className="text-blue-400">UK GDPR</strong>, ensuring that your corporate intelligence remains secure, private, and under your absolute control.
            </p>
          </div>

          <section>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><Database size={18} /></div>
              1. Data Input & Collection
            </h2>
            <p className="text-sm font-medium mb-4">
              To execute our engineering protocols and consultancy services, we process the following data points:
            </p>
            <ul className="grid md:grid-cols-2 gap-3 mt-4 list-none p-0">
              <li className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs font-bold uppercase tracking-wider flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div> Identity: Professional Credentials
              </li>
              <li className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs font-bold uppercase tracking-wider flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div> Connectivity: Corporate Endpoints
              </li>
              <li className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs font-bold uppercase tracking-wider flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div> Technical: IP & System Metadata
              </li>
              <li className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs font-bold uppercase tracking-wider flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div> Logical: Project Architecture Briefs
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><Scale size={18} /></div>
              2. Processing Logic
            </h2>
            <p className="text-sm">We operate under a strict "Necessary Access Only" policy. Data processing occurs only to:</p>
            <div className="space-y-4 mt-6 text-sm leading-relaxed">
              <div className="flex gap-4 items-start bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-1 bg-blue-600 self-stretch rounded-full"></div>
                <p className="m-0"><strong className="text-slate-900">Contractual Execution:</strong> Facilitating the deployment of software solutions and milestone-based deliverables.</p>
              </div>
              <div className="flex gap-4 items-start bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-1 bg-slate-900 self-stretch rounded-full"></div>
                <p className="m-0"><strong className="text-slate-900">Regulatory Compliance:</strong> Adhering to Scottish financial laws and HMRC reporting requirements.</p>
              </div>
            </div>
          </section>

          <section className="bg-blue-600 text-white p-8 rounded-[2rem] shadow-xl shadow-blue-100 relative overflow-hidden">
            <div className="absolute -bottom-4 -right-4 opacity-10">
                <Lock size={120} />
            </div>
            <h2 className="text-xl font-black flex items-center gap-3 mb-6">
              <Lock size={20} /> 3. Your Data Sovereignty
            </h2>
            <p className="text-sm mb-8 text-blue-50 font-medium leading-relaxed">
              In accordance with UK GDPR, you maintain absolute control over your digital assets. You may trigger any of the following requests at any time:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {['Execute Data Access', 'Logical Rectification', 'Permanent Erasure', 'Processing Restriction'].map((right) => (
                 <div key={right} className="flex items-center gap-3 bg-white/10 p-4 rounded-xl border border-white/20 text-[10px] font-black uppercase tracking-[0.15em]">
                   <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                   {right}
                 </div>
               ))}
            </div>
          </section>

          {/* Compliance Contact */}
          <section className="pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-black text-slate-900 mb-2">Legal Uplink</h2>
              <p className="text-sm font-medium text-slate-400">Direct all data-related inquiries to our compliance desk.</p>
              <div className="mt-6">
                 <a href="mailto:info@flashlogic.uk" className="inline-flex items-center gap-3 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-all">
                   <Mail size={16} /> info@flashlogic.uk
                 </a>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-[1.5rem] border border-slate-200 text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-loose">
              <strong className="text-slate-900 block mb-1">Registered Entity: FlashLogic LTD</strong>
              3 Fitzroy Place, Finnieston<br/>
              Glasgow, G3 7RH, Scotland<br/>
              CRN: SC882060
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}