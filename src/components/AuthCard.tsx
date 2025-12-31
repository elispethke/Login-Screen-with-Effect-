import { useState } from "react"
import logo from  "/minha-logo.png"

export default function AuthCard() {
  const [mode, setMode] = useState<"login" | "register">("login")
  const [isAnimating, setIsAnimating] = useState(false)

  function handleSwitch(next: "login" | "register") {
    if (isAnimating) return

    setIsAnimating(true)

    setTimeout(() => {
      setMode(next)
    }, 600)

    setTimeout(() => {
      setIsAnimating(false)
    }, 1200)
  }
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="relative w-[900px] h-[420px] rounded-2xl shadow-xl overflow-hidden bg-white">

        {/* Overlay roxo animado */}
        <div
          className={`
            absolute inset-0 z-20  bg-indigo-600
            transition-transform duration-[1200ms] ease-in-out
            ${isAnimating ? "translate-x-0" : mode === "login" ? "-translate-x-full" : "translate-x-full"}
          `}
        />

        {/* Card interno */}
        <div className="relative z-10 w-full h-full flex">

          {/* Painel esquerdo */}
          <div
            className={`
              w-1/2 h-full flex flex-col justify-center px-14
              transition-all duration-[1200ms] ease-in-out
              ${mode === "login" ? "bg-white" : "bg-indigo-600 text-white"}
            `}
          >
            {mode === "login" ? (
              <>
                <h2 className="text-2xl font-semibold mb-6">Login</h2>

                <input className="input" placeholder="Email" />
                <input className="input mt-3" placeholder="Password" type="password" />

                <button className="btn-primary mt-6">SIGN IN</button>

                <p className="text-sm text-gray-500 mt-4">
                  Don’t have an account?{" "}
                  <button
                    onClick={() => handleSwitch("register")}
                    className="text-indigo-600 font-medium"
                  >
                    Sign up
                  </button>
                </p>
              </>
            ) : (
              <span className="flex items-center justify-center">
               <img 
               src={logo}
               alt="Logo"
               className="w-40 h-40"
               />
               
                </span>
            )}
          </div>

          {/* Painel direito */}
          <div
            className={`
              w-1/2 h-full flex flex-col justify-center px-14
              transition-all duration-[1200ms] ease-in-out
              ${mode === "register" ? "bg-white" : "bg-indigo-600 text-white"}
            `}
          >
            {mode === "register" ? (
              <>
                <h2 className="text-2xl font-semibold mb-6">Register</h2>

                <input className="input" placeholder="Name" />
                <input className="input mt-3" placeholder="Email" />
                <input className="input mt-3" placeholder="Password" type="password" />

                <button className="btn-primary mt-6">SIGN UP</button>

                <p className="text-sm text-gray-500 mt-4">
                  Already have an account?{" "}
                  <button
                    onClick={() => handleSwitch("login")}
                    className="text-indigo-600 font-medium"
                  >
                    Sign in
                  </button>
                </p>
              </>
            ) : (
               <span className="flex items-center justify-center">
               <img 
               src={logo}
               alt="Logo"
               className="w-40 h-40"
               />
               
                </span>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
