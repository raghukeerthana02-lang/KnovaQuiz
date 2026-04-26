import { NavLink } from "react-router-dom"
const NavBar=()=>{
    return(
        <nav className="w-full bg-oceanNavy border-b border-slate-800 shadow-md">
            <div className="pl-16 pr-6 md:pl-24 md:pr-12 py-6 flex items-center justify-between">
                {/*Brand*/}
                <div className="text-2xl font-bold text-oceanGlow tracking-wide">
                    KnovaQuiz
                </div>
                {/*Navigation Links*/}
                <div className="flex gap-6 text-sm font-medium">
                    <NavLink to="/topics" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Concept Map
                    </NavLink>
                    <NavLink to="/practice/addition" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Practice
                    </NavLink>
                    <NavLink to="/dashboard" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Dashboard
                    </NavLink>
                    <NavLink to="/interview/addition" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Interview Mode
                    </NavLink>
                </div>
                {/* Future user signal panel */}
                <div className="hidden md:flex items-center gap-3 text-xs text-slate-400">
                    Signal stable
                </div>
            </div>
        </nav>
    )
}
export default NavBar