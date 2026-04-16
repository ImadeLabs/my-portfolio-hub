import React from 'react';
import { 
  ShieldCheck, 
  ArrowUpRight, 
  CheckCircle2, 
  Building2, 
  ShieldAlert, 
  PhoneCall,
  Globe,
  Briefcase,
  FileSearch,
  Users,
  HardHat,
  SearchCheck,
  Navigation
} from 'lucide-react';

export default function VerifiedCityConsultHub() {
  const whatsappNumber = "+2348105105757";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace('+', '')}?text=I%20need%20to%20verify%20a%20property%20before%20I%20pay`;

  const services = [
    { title: "Consultancy Service", icon: <Briefcase size={18} /> },
    { title: "Client Representation", icon: <Users size={18} /> },
    { title: "Property Inspection", icon: <HardHat size={18} /> },
    { title: "Document Verification", icon: <FileSearch size={18} /> },
    { title: "Site Coordination", icon: <Building2 size={18} /> },
  ];

  const listings = [
    {
      id: 1,
      title: "Galadimawa Estate Portfolio",
      description: "Premium verified residential listing. Strategic location with fully audited land titles and site coordinates.",
      link: "https://galadimawa-estate.vercel.app/",
      tag: "Residential",
      status: "AGIS Verified"
    },
    {
      id: 2,
      title: "Solar City Abuja",
      description: "Smart City investment opportunity. Professional structural integrity audit and title verification completed.",
      link: "https://solarcityabj-t768.vercel.app/",
      tag: "Smart City",
      status: "Due Diligence Complete"
    },
    {
      id: 3,
      title: "Loko4Bed - Lokogoma",
      description: "Secure residential investment in the heart of the Lokogoma axis. Fully represented and verified.",
      link: "https://loko4bed.vercel.app/",
      tag: "Residential",
      status: "Green Light"
    },
    {
      id: 4,
      title: "Supercell Delta",
      description: "High-yield property investment. Our team has confirmed all technical and legal specifications.",
      link: "https://supercell-delta.vercel.app/",
      tag: "Investment",
      status: "Fully Audited"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Risk Warning Sticky Banner */}
      <div className="bg-[#B91C1C] text-white py-3.5 px-4 text-center text-[10px] md:text-xs font-black tracking-[0.2em] uppercase sticky top-0 z-[100] shadow-lg">
        <span className="flex items-center justify-center gap-3">
          <ShieldAlert size={16} className="animate-pulse" /> DON'T PAY ANY KOBO FOR PROPERTY UNTIL WE CLEAR THE DOUBTS
        </span>
      </div>

      {/* Hero Section */}
      <header className="px-6 pt-20 pb-16 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex p-5 bg-emerald-50 rounded-[2rem] mb-8 text-emerald-700 ring-8 ring-emerald-50/50">
              <SearchCheck size={52} strokeWidth={1.2} />
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[0.9] text-slate-900">
              Property Portal
            </h1>
            <p className="text-slate-500 text-lg md:text-2xl max-w-2xl mx-auto leading-snug mb-12">
              One secure link to all property listings and investment opportunities in Abuja
            </p>
            
            {/* Horizontal Service Scroll on Mobile / Flex on Desktop */}
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl">
              {services.map((s, i) => (
                <div key={i} className="flex items-center gap-2.5 px-5 py-2.5 bg-white rounded-2xl text-[11px] font-bold text-slate-600 border border-slate-200 shadow-sm transition-transform hover:-translate-y-1">
                  <span className="text-emerald-600">{s.icon}</span> {s.title}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Consultancy Value Section */}
      <section className="py-24 px-6 bg-[#06241C] text-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7">
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-[1.1]">
              Protecting Local & <br/><span className="text-emerald-400 font-outline">Diaspora Investors</span>
            </h2>
            <p className="text-emerald-100/80 text-xl mb-10 leading-relaxed font-light">
              Abuja real estate no be small thing—na serious matter. We dey ground to represent you well-well and make sure say everything correct. Whether you dey Nigeria or abroad, we go confirm say all the documents match the real property for site.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                 <ShieldCheck size={28} className="text-emerald-400" /> 
                 <span className="font-bold text-sm tracking-tight">Zero-Scam Guarantee</span>
               </div>
               <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                 <Navigation size={28} className="text-emerald-400" /> 
                 <span className="font-bold text-sm tracking-tight">On-Site Representation</span>
               </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-emerald-500 p-10 rounded-[3rem] shadow-2xl shadow-emerald-500/20 relative group overflow-hidden">
              <div className="relative z-10">
                <p className="text-2xl font-black text-emerald-950 italic mb-10 leading-tight">
                  "My mission is strictly due diligence. My engineering background ensures 
                  structural and legal safety for your capital."
                </p>
                <a href={whatsappLink} className="flex items-center justify-center gap-4 bg-emerald-950 text-white w-full py-6 rounded-[1.5rem] font-black text-xl transition-all hover:bg-black hover:scale-[1.02] active:scale-[0.98]">
                  <PhoneCall size={24} /> REQUEST AUDIT
                </a>
              </div>
              {/* Decorative Circle */}
              <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-emerald-400/30 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Listings Grid */}
      <main className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex items-center gap-4 mb-16">
          <h3 className="text-4xl font-black uppercase tracking-tighter">Active Properties</h3>
          <div className="h-[2px] flex-grow bg-slate-100"></div>
          <div className="px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase">{listings.length} Units</div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-16">
          {listings.map((item) => (
            <div key={item.id} className="group flex flex-col">
              <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden transition-all duration-500 group-hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] group-hover:border-emerald-200 flex flex-col h-full ring-1 ring-slate-100 group-hover:ring-emerald-100">
                <div className="p-10 flex-grow">
                  <div className="flex justify-between items-start mb-8">
                    <span className="px-5 py-1.5 bg-slate-50 text-slate-500 text-[10px] font-black rounded-full uppercase tracking-[0.1em] border border-slate-100">
                      {item.tag}
                    </span>
                    <div className="flex items-center gap-2 text-emerald-600 text-[10px] font-black uppercase tracking-widest">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                      {item.status}
                    </div>
                  </div>
                  
                  <h3 className="text-4xl font-black mb-5 group-hover:text-emerald-800 transition-colors tracking-tight leading-none">
                    {item.title}
                  </h3>
                  
                  <p className="text-slate-500 text-base leading-relaxed mb-8 font-medium">
                    {item.description}
                  </p>
                </div>

                <div className="p-10 pt-0 flex flex-col gap-4">
                  <a 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-6 bg-slate-900 text-white rounded-3xl font-black hover:bg-emerald-600 transition-all shadow-xl shadow-slate-900/10 text-sm uppercase tracking-widest"
                  >
                    VIEW LISTING <ArrowUpRight size={20} />
                  </a>
                  <a 
                    href={`${whatsappLink} regarding ${item.title}`}
                    className="flex items-center justify-center gap-3 w-full py-5 border border-slate-200 rounded-3xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-all text-xs uppercase tracking-widest"
                  >
                    INQUIRE VIA WHATSAPP <Globe size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer / Branding */}
      <footer className="bg-white py-32 px-6 border-t border-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-slate-900 font-black text-4xl mb-8 flex items-center justify-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl text-white">
                <ShieldCheck size={32} strokeWidth={2.5} />
            </div>
            VERIFIED CITY
          </div>
          <p className="text-slate-400 text-base max-w-lg mx-auto leading-relaxed mb-12 font-medium">
            Specialized in Real Estate Due Diligence, Structural Engineering Audits, 
            and Client Representation across Abuja, FCT.
          </p>
          <div className="flex justify-center gap-10 font-black text-[10px] text-slate-300 tracking-[0.5em] uppercase">
             <span className="hover:text-emerald-600 transition-colors cursor-default">Abuja</span>
             <span className="hover:text-emerald-600 transition-colors cursor-default">Engineering</span>
             <span className="hover:text-emerald-600 transition-colors cursor-default">Trust</span>
          </div>
          <div className="mt-16 text-slate-200 text-[10px] font-black tracking-widest">
            © {new Date().getFullYear()} ENGR. CORNELIUS | CIVIL & SOFTWARE SOLUTIONS
          </div>
        </div>
      </footer>
    </div>
  );
}