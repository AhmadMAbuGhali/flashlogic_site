import Link from 'next/link';
import { Code2, Cpu, Globe, ArrowRight, Layers, ShieldCheck, Zap, Monitor, Database } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#fcfcfd]">
      {/* Hero Section - تصميم نصوص يعكس السرعة والذكاء */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] -z-10"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[30%] h-[40%] bg-blue-100/40 blur-[120px] rounded-full -z-10"></div>
        
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-[11px] font-black tracking-[0.2em] text-blue-700 uppercase bg-blue-50/50 border border-blue-100 rounded-full backdrop-blur-sm">
            <Zap size={12} className="fill-blue-700" /> High-Velocity Engineering • Scotland
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9]">
            High-Speed Code. <br /> Bulletproof <span className="text-blue-600">Logic.</span>
          </h1>
          
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            At <span className="text-slate-900 font-bold">FlashLogic</span>, we eliminate the friction between complex ideas and digital reality. We engineer high-performance systems with the speed of thought and the precision of logic.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Link href="mailto:info@flashlogic.uk" className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-blue-600 hover:shadow-[0_20px_40px_rgba(37,99,235,0.3)] transition-all flex items-center justify-center gap-3 group">
              Initialize Project <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="#logic" className="bg-white/80 backdrop-blur-md text-slate-900 border border-slate-200 px-10 py-5 rounded-2xl font-bold hover:bg-slate-50 transition-all text-center">
              Our Core Logic
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section - مسميات تعكس التميز التقني */}
      <section className="py-24 max-w-7xl mx-auto px-6" id="logic">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Engineering Verticals</h2>
            <p className="text-slate-500 font-medium">Where velocity meets stability. We specialize in sectors that demand absolute logical integrity.</p>
          </div>
          <div className="hidden md:block h-px flex-1 bg-slate-100 mx-10 mb-4"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: 'Architectural Logic', 
              desc: 'Building the structural backbone of your enterprise with high-integrity backend systems and scalable microservices.', 
              icon: <Monitor size={30} />,
              tag: 'Core Systems'
            },
            { 
              title: 'Algorithmic Fintech', 
              desc: 'Ultra-secure financial processing and API integrations where every millisecond of logic counts for your bottom line.', 
              icon: <Database size={30} />,
              tag: 'High Velocity'
            },
            { 
              title: 'Cloud Orchestration', 
              desc: 'Intelligent AWS & Azure architectures designed to scale automatically with your business growth velocity.', 
              icon: <Layers size={30} />,
              tag: 'Scale'
            }
          ].map((service, i) => (
            <div 
              key={i} 
              className="group relative p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                {service.icon}
              </div>
              <div className="mb-8 p-4 bg-slate-50 w-fit rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                {service.icon}
              </div>
              <span className="text-[10px] font-black text-blue-600 tracking-widest uppercase mb-4 block">{service.tag}</span>
              <h3 className="text-2xl font-black mb-4 text-slate-900 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-500 leading-relaxed text-[15px] font-medium">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section - ربط الاسم بالمصداقية القانونية في اسكتلندا */}
      <section className="py-24 bg-slate-900 rounded-[3rem] mx-6 mb-24 relative overflow-hidden text-center md:text-left" id="about">
        <div className="absolute bottom-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-6xl mx-auto px-10 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-[10px] font-bold tracking-widest text-green-400 uppercase bg-green-400/10 border border-green-400/20 rounded-lg">
              <ShieldCheck size={14} /> Registered Excellence
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">
              Logic-Driven. <br /><span className="text-blue-400">Globally Trusted.</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-10 text-lg">
              <strong className="text-white">FlashLogic LTD</strong> is more than a consultancy—it is an engineering hub based in <strong className="text-white">Glasgow (SC882060)</strong>. We merge rapid deployment with Scottish corporate governance to deliver unmatched technical quality.
            </p>
            <div className="grid grid-cols-2 gap-8 max-w-sm">
                <div>
                    <p className="text-3xl font-black text-white font-mono tracking-tighter uppercase">SC882060</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Scottish Entity</p>
                </div>
                <div>
                    <p className="text-3xl font-black text-white font-mono tracking-tighter">100%</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">IP Ownership</p>
                </div>
            </div>
          </div>
          <div className="flex-1 bg-white/5 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl">
             <div className="space-y-6">
                <h4 className="text-xl font-bold text-white mb-4 tracking-tight">The Glasgow Operation</h4>
                <p className="text-slate-400 text-sm leading-loose">
                  Our headquarters at <span className="text-white font-bold">3 Fitzroy Place</span> serves as our strategic logic center. From this hub, we manage complex migrations and digital transformations, ensuring that every byte of code serves a clear business purpose.
                </p>
                <div className="pt-6 border-t border-white/10">
                   <Link href="mailto:info@flashlogic.uk" className="text-blue-400 font-bold hover:text-white transition-colors flex items-center gap-2">
                     Sync With Our Engineers <ArrowRight size={16} />
                   </Link>
                </div>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
}