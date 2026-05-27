import {Link} from "react-router-dom"
import AuthLayout from "../layouts/AuthLayout"
import {FcGoogle} from "react-icons/fc"
import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

function LoginPage(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [emailError, setEmailError] = useState("")
    const [passwordError, setPasswordError] = useState("")
    const [loading, setLoading]=useState(false)
    const [authError, setAuthError]=useState("")
    const navigate=useNavigate()

    function validateForm() {
        let valid = true
        setEmailError("")
        setPasswordError("")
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

    async function handleSubmit(
        e:React.FormEvent
    ){
        e.preventDefault()
        setAuthError("")
        const isValid= validateForm()
        if (!isValid) return
        try{
            setLoading(true)
            await new Promise((resolve)=>
                setTimeout(resolve, 1500)
            )
            if (email!="demo@knovaquiz.com"){
                setAuthError("No account found with this email")
                return
            }
            navigate("/dashboard")
        } catch (error){
            setAuthError("Something went wrong")
        } finally {
            setLoading(false)
        }

    }

    return(
        <AuthLayout
            title="Welcome Back"
            subtitle="Continue your adaptive learning journey">
            <form className="space-y-5" noValidate onSubmit={handleSubmit}>
                <div>
                    <label className="block text-sm text-slate-300 mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        
                        className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                    {emailError && (
                        <p className="text-red-400 text-sm mt-2">{emailError}</p>
                    )}
                </div>
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="text-sm text-slate-300">
                            Password
                        </label>
                        <button
                            type="button"
                            className="text-sm text-cyan-300 hover:text-cyan-200"
                        >
                            Forgot Password?
                        </button>
                    </div>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        
                        className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                    {passwordError && (
                        <p className="text-red-400 text-sm mt-2">{passwordError}</p>
                    )}
                </div>
                {authError && (
                    <div className=" bg-red-500/10
                    border
                    border-red-500/20
                    text-red-300
                    text-sm
                    px-4
                    py-3
                    rounded-xl">
                        {authError}
                    </div>
                )}
                <button
                type="submit"
                disabled={loading}
                className="
                    w-full
                    py-3
                    rounded-xl
                    bg-cyan-400
                    hover:bg-cyan-300
                    text-slate-900
                    font-semibold
                    transition
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                "
                >
                {loading? "Signing In...":"Sign In"}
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
                    Don't have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-cyan-300 hover:text-cyan-200"
                    >
                        Sign Up
                    </Link>
                </p>
            </form>
        </AuthLayout>
    )
}
export default LoginPage