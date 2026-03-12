import { FileText, Gavel, Scale, ShieldAlert, BadgeCheck, Mail } from 'lucide-react';

export default function TermsOfService() {
  const lastUpdated = "March 12, 2026"; 

  return (
    <main className="min-h-screen bg-[#fafafa] py-24 px-6 relative overflow-hidden">
      {/* Decorative Law Icon Background */}
      <div className="absolute top-10 right-10 opacity-[0.02] pointer-events-none">
        <Scale size={400} />
      </div>
      
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-[2.5rem] shadow-[0_25px_70px_rgba(0,0,0,0.02)] border border-slate-200/50 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12 pb-10 border-b border-slate-100">
          <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-purple-100">
            <FileText size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Terms of Service</h1>
            <p className="text-[13px] text-purple-600 font-bold tracking-[0.2em] uppercase mt-1">
              FlashLogic LTD • Master Service Agreement
            </p>
          </div>
          <div className="md:ml-auto text-right">
             <span className="text-[11px] font-bold text-slate-400 block uppercase tracking-widest">Legal Version 1.4</span>
             <span className="text-xs text-slate-500 italic font-medium tracking-tighter uppercase">Updated: {lastUpdated}</span>
          </div>
        </div>

        <div className="space-y-12 text-slate-600 leading-relaxed">
          
          <section className="bg-slate-50 p-6 rounded-2xl border-l-4 border-purple-500">
            <p className="m-0 text-slate-800 font-medium italic">
              "By engaging with FlashLogic LTD, you enter into a legally binding agreement governed by the laws of Scotland. These terms safeguard the integrity of our engineering standards and client interests."
            </p>
          </section>

          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600"><BadgeCheck size={18} /></div>
              1. Engagement & Services
            </h2>
            <p>
              <strong className="text-slate-900">FlashLogic LTD</strong> (Company No: SC882060) provides high-end software engineering, technical consultancy, and enterprise-grade digital solutions. Formal engagement commences upon the execution of a Statement of Work (SOW) or the clearance of an initial commitment fee.
            </p>
          </section>

          {/* Section 2 - Intellectual Property */}
          <section className="bg-[#0f172a] text-slate-300 p-8 rounded-[2rem] shadow-xl">
            <h2 className="text-xl font-black text-white flex items-center gap-3 mb-6">
              <Gavel size={20} className="text-purple-400" /> 2. Intellectual Property (IP) Sovereignty
            </h2>
            <div className="space-y-4 text-sm leading-relaxed">
              <p>Unless expressly defined in the SOW:</p>
              <ul className="space-y-4 list-none p-0">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 shrink-0"></div>
                  <span><strong className="text-white font-bold">Retention of Rights:</strong> All intellectual property, including proprietary algorithms, source code, and architectural designs, remain the property of FlashLogic LTD until all contractual obligations and project fees are settled in full.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 shrink-0"></div>
                  <span><strong className="text-white font-bold">Commercial License:</strong> Upon final settlement, the client is granted a perpetual, non-exclusive, worldwide license to utilize the delivered assets for their intended business operations.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 3 - Liability */}
          <section className="p-8 bg-red-50/50 rounded-[2rem] border border-red-100">
            <h2 className="text-xl font-black text-red-900 flex items-center gap-3 mb-4">
              <ShieldAlert size={20} /> 3. Limitation of Liability
            </h2>
            <p className="text-sm text-red-800 font-medium leading-relaxed">
              FlashLogic LTD shall not be held liable for indirect losses, data breaches resulting from third-party infrastructure, or loss of profits arising from service delivery. Our total indemnity is capped at the total professional fees paid for the specific deliverable in dispute.
            </p>
          </section>

          {/* Section 4 - Governing Law */}
          <section>
            <h2 className="text-xl font-black text-slate-900 mb-4">4. Governing Law & Jurisdiction</h2>
            <p className="text-[15px]">
              This Agreement is strictly governed by the laws of <strong className="text-slate-900 underline decoration-purple-500 underline-offset-4">Scotland</strong>. Any legal discourse shall be subject to the exclusive jurisdiction of the Scottish Courts.
            </p>
          </section>

          {/* Section 5 - Footer Info */}
          <section className="pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-xl font-black text-slate-900 mb-2">Legal Compliance Office</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] leading-loose">
                FlashLogic LTD (CRN: SC882060)<br/>
                Office 1510, 3 Fitzroy Place, 1/1 Sauchiehall Street<br/>
                Finnieston, Glasgow Central, G3 7RH
              </p>
            </div>
            <a 
              href="mailto:info@flashlogic.uk" 
              className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-purple-600 transition-all shadow-xl group"
            >
              <Mail size={18} className="group-hover:rotate-12 transition-transform" />
              Consult Legal Department
            </a>
          </section>

        </div>
      </div>
    </main>
  );
}