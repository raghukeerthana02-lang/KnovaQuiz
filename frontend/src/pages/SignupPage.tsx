import {Link, useNavigate} from "react-router-dom"
import AuthLayout from "../layouts/AuthLayout"
import {FcGoogle} from "react-icons/fc"
import { useState } from "react"
import { signupUser } from "../services/auth"

function SignupPage(){
    const navigate = useNavigate()
    const [name, setName]=useState("")
    const [email, setEmail]=useState("")
    const [password, setPassword]=useState("")
    const [nameError, setNameError] = useState("")
    const [emailError, setEmailError] = useState("")
    const [passwordError, setPasswordError] = useState("")
    const [authError, setAuthError]=useState("")
    const [loading, setloading]=useState(false)
    function validateForm() {
        let valid = true
        setNameError("")
        setEmailError("")
        setPasswordError("")
        
        const nameRegex = /^[a-zA-Z\s\-']+$/
        if (!nameRegex.test(name)) {
            setNameError("Name can only contain letters, spaces, hyphens, and apostrophes")
            valid = false
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.(com|net|org|edu|io|ai)$/i
        if (!emailRegex.test(email)) {
            setEmailError("Enter a valid email address")
            valid = false
        }
        if (password.length < 6) {
            setPasswordError("Password must be at least 6 characters")
            valid = false
        }
        
        return valid
    }

    async function handleSubmit(e:React.FormEvent) {
        e.preventDefault()
        setAuthError("")
        const isValid = validateForm()
        if (!isValid) return
        try{
            setloading(true)
            await signupUser(
                name,
                email,
                password
            )
            navigate("/dashboard")
        }
        catch(error:any){
            setAuthError(
                error.response?.data?.detail||"Signup failed"
            )
        }
        finally{
            setloading(false)
        }
    }
    return(
        <AuthLayout
            title="Create Account"
            subtitle="Start building mastery with Knovaquiz">
            <form className="space-y-5" noValidate  onSubmit={handleSubmit}>
                <div>
                    <label className="block text-sm text-slate-300 mb-2">
                        Full Name
                    </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full
                            rounded-xl
                            bg-[#13283d]
                            border
                            border-white/10
                            px-4
                            py-3
                            text-white
                            placeholder-slate-400
                            outline-none
                            focus:ring-2
                            focus:ring-cyan-400"
                    />
                    {nameError && (
                        <p className="text-red-400 text-sm mt-2">{nameError}</p>
                    )}
                </div>
                <div>
                    <label  className="block text-sm text-slate-300 mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        
                        className="
                            w-full
                            rounded-xl
                            bg-[#13283d]
                            border
                            border-white/10
                            px-4
                            py-3
                            text-white
                            placeholder-slate-400
                            outline-none
                            focus:ring-2
                            focus:ring-cyan-400
                        "
                        />
                        {emailError && (
                        <p className="text-red-400 text-sm mt-2">
                            {emailError}
                        </p>
                        )}
                </div>
                <div>
                    <label className="block text-sm text-slate-300 mb-2">
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                     
                        className="
                            w-full
                            rounded-xl
                            bg-[#13283d]
                            border
                            border-white/10
                            px-4
                            py-3
                            text-white
                            placeholder-slate-400
                            outline-none
                            focus:ring-2
                            focus:ring-cyan-400
                        "
                        />
                        {passwordError && (
                        <p className="text-red-400 text-sm mt-2">
                            {passwordError}
                        </p>
                        )}
                </div>
            
                {authError && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-300 text-sm px-4 py-3 rounded-xl">
                        {authError}
                    </div>
                )}
                <button
                    type="submit"
                    disabled={loading || password.length === 0}
                    className="w-full mt-2 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "Creating Account..." : "Create Account"}
                </button>
           
                <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-white/20"></div>
                    <div className="text-slate-400 text-sm">OR</div>
                    <div className="h-px flex-1 bg-white/20"></div>
                </div>
                <button
                    type="button"
                    className="w-full py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition text-white flex items-center justify-center gap-3">                    
                    <FcGoogle className="text-l" />
                    Continue with Google
                </button>
                <p className="text-center text-sm text-slate-400">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-cyan-300 hover:text-cyan-200"
                    >
                        Sign In
                    </Link>
                </p>
            </form>
        </AuthLayout>
    )
}
export default SignupPage