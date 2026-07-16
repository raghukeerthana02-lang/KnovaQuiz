import { NavLink } from "react-router-dom"
const NavBar=()=>{
    return(
        <nav className="w-full bg-oceanNavy border-b border-slate-800 shadow-md">
            <div className="px-6 md:px-16 lg:px-24 2xl:pl-50 py-6 flex items-center justify-between">
                {/*Brand*/}
                <div className="flex-1 text-2xl font-bold text-oceanGlow tracking-wide">
                    KnovaQuiz
                </div>
                {/*Navigation Links - centered*/}
                <div className="flex-1 flex justify-center gap-6 2xl:gap-10 text-sm font-medium whitespace-nowrap">
                    <NavLink to="/" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Home
                    </NavLink>
                    <NavLink to="/topics" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Concept Map
                    </NavLink>
                    <NavLink to="/quiz" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Quiz
                    </NavLink>
                    
                    <NavLink to="/dashboard" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Dashboard
                    </NavLink>
                    <NavLink to="/guide" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Guide
                    </NavLink>
                    <NavLink to="/teach/:microtopic" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Teach
                    </NavLink>
                    <NavLink to="/practice" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Practice
                    </NavLink>
                    <NavLink to="/interview/addition" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Interview Mode
                    </NavLink>
                     <NavLink to="/finish" className={({isActive})=>
                        isActive?"text-oceanGlow":"text-slate-300 hover:text-white transition"
                    }>
                        Finish session
                    </NavLink>
                    
                </div>
                {/* Future user signal panel */}
                <div className="flex-1 hidden md:flex items-center justify-end gap-4">
                    <NavLink to="/login" className="text-sm text-slate-300 hover:text-white transition">
                        Login
                    </NavLink>
                    <NavLink to="/signup" className="px-4 py-2 rounded-xl bg-linear-to-r from-oceanBlue to-oceanGreen text-sm font-semibold transition hover:scale-[1.05]">
                        Sign Up
                    </NavLink>
                </div>
                
            </div>
        </nav>
    )
}
export default NavBar