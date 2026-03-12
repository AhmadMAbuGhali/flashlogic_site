import { RefreshCcw, AlertCircle, Calendar, CheckCircle2, CreditCard, Mail } from 'lucide-react';

export default function RefundPolicy() {
  const lastUpdated = "March 12, 2026"; 

  return (
    <main className="min-h-screen bg-[#fcfcfd] py-24 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-orange-50/50 to-transparent -z-10"></div>
      
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-slate-200/60 relative">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12 pb-10 border-b border-slate-100">
          <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-100">
            <RefreshCcw size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Refund & Cancellation</h1>
            <p className="text-[13px] text-orange-600 font-bold tracking-[0.2em] uppercase mt-1">
              FlashLogic LTD • Global Billing Policy
            </p>
          </div>
          <div className="md:ml-auto text-right">
             <span className="text-[11px] font-bold text-slate-400 block uppercase tracking-widest">Policy ID: FL-REF-2026</span>
             <span className="text-[10px] text-slate-500 font-black tracking-tighter">REG: SC882060</span>
          </div>
        </div>

        <div className="space-y-12 text-slate-600 leading-relaxed">
          
          {/* Important Notice Box */}
          <section className="bg-[#0f172a] p-8 rounded-[2rem] text-slate-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <AlertCircle size={80} />
            </div>
            <div className="relative z-10 flex gap-4">
              <div className="w-1 bg-orange-500 rounded-full"></div>
              <p className="text-[15px] m-0 leading-relaxed">
                <strong className="text-white">Professional Service Notice:</strong> As <strong className="text-orange-400">FlashLogic LTD</strong> delivers bespoke software engineering and specialized technical consultancy, all work is executed on a <span className="font-bold text-white underline decoration-orange-500 underline-offset-4">Milestone-Based Execution Model</span>. This ensures full transparency and compliance with <strong className="text-white">Scottish B2B service regulations</strong>.
              </p>
            </div>
          </section>

          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><CheckCircle2 size={18} /></div>
              1. Milestone Approvals
            </h2>
            <p className="mb-4">
              Our engineering projects are structured into distinct phases (e.g., Discovery, Architecture, Sprint Cycles, QA). Approval of a milestone constitutes formal acceptance of the deliverables for that specific phase.
            </p>
            <div className="bg-slate-50 p-5 rounded-xl border border-dashed border-slate-200 text-sm font-bold text-slate-800 italic">
              "Funds allocated to a signed-off milestone are non-refundable, as they represent specialized labor and infrastructure resources already utilized."
            </div>
          </section>

          {/* Section 2 */}
          <section className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><Calendar size={18} /></div>
                2. Project Cancellation
              </h2>
              <p className="text-sm">
                Partners may pause or terminate an engagement with a <strong className="text-slate-900">14-day formal notice</strong>. FlashLogic will provide an itemized invoice for all engineering hours completed up to the termination date.
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><CreditCard size={18} /></div>
                3. Financial Remittance
              </h2>
              <p className="text-sm">
                Refunds for uninitiated work phases are remitted via <strong>Wise, Stripe, or Bank Transfer</strong> within 10 business days, subject to a 5% administrative processing fee.
              </p>
            </div>
          </section>

          {/* Section 4 - The "Contact Us" for Finance */}
          <section className="pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Billing & Finance</h2>
              <p className="text-[13px] font-medium text-slate-400 uppercase tracking-widest">Need assistance with your invoice?</p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
                <a 
                href="mailto:info@flashlogic.uk" 
                className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-lg shadow-blue-100 group"
                >
                <Mail size={18} className="group-hover:rotate-12 transition-transform" />
                Contact Billing Desk
                </a>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Office: Glasgow, Scotland</span>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}