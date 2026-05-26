import type { ReactNode } from "react"
type AuthLayoutProps={
    title:string,
    subtitle:string,
    children:ReactNode
}
function AuthLayout({
    title,
    subtitle,
    children,

}:AuthLayoutProps){
    return(
        <div className="min-h-screen bg-oceanDeep flex items-center justify-center px-4 relative overflow-hidden" >
         {/* Background Glow */}
            

            {/* Auth Card */}
            <div className="w-full max-w-lg backdrop-blur-xl bg-[#061628]/80 border border-cyan-400/20 rounded-3xl p-8 relative z-10 shadow-2xl shadow-[0_0_25px_rgba(34,211,238,0.12)] transition-all duration-300 ">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-white mb-3">
                        {title}
                    </h1>
                    <p className="text-slate-300 text-sm">
                        {subtitle}
                    </p>
                </div>
                {children}
            </div>
        </div>
    )
}
export default AuthLayout