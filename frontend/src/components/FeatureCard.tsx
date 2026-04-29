import type { ReactNode } from "react";
type FeatureCardProps={
    icon: ReactNode
    title: string
    subtext: string
    description: string
    cta:string
}
export default function FeatureCard({
    icon, 
    title,
    subtext,
    description,
    cta
}: FeatureCardProps){
    return (
    
    <div className="group relative flex flex-col h-full rounded-2xl border border-sky-400/15 bg-[#0f2135]/50 backdrop-blur-lg p-7 transition-all duration-300 hover:border-sky-400/40 hover:shadow-[0_10px_40px_rgba(56,189,248,0.15)] hover:-translate-y-1">
      
      {/* icon + title */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 h-12 rounded-xl bg-sky-400/10 flex items-center justify-center text-sky-300 group-hover:bg-sky-400/20 transition shrink-0">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
     {/* subtext*/}
     <div className="text-sm mt-3 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent font-medium">
        {subtext}
      </div>
      {/* description */}
      <p className="text-sm text-slate-300 leading-relaxed mb-6 mt-3">
        {description}
      </p>
      {/*cta*/}
      <div className="mt-auto">
        <button className="px-4 py-2 rounded-lg text-black text-sm font-medium bg-gradient-to-r from-blue-700 to-emerald-500 hover:scale-[1.04] transition">
            {cta} →
        </button>
      </div>
      

    </div>
  )
}