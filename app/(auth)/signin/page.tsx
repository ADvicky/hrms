// import Image from 'next/image'
// import React from 'react'

// function Login() {
//   return (
//     <div className='w-full bg-white '>
//         <div className='grid md:grid-cols-2 grid-cols-1 '>
//         <div className='w-full min-w-0 flex justify-center items-center   md:visible bg-secondary/10 h-screen'>
//         <div className='rounded-full p-4 bg-secondary'>
//         <p className='text-sm text-white'>AB</p>
//         </div>
//         </div>
//         <div className='w-full min-w-0 gap-2 h-screen rounded-md'>
//             <h1 className='text-md font-semibold'>Welcome back</h1>
//             <p className='text-sm '>Sign in to your HRMS workspace.</p>
            
//             <button>
//             Continue with Google
//             </button>

//             <div className='border border-white/10 w-1/2' /> <span>or</span><div className='border border-white/10 w-1/2' />

//         </div>
//         </div>
//     </div>
//   )
// }

// export default Login

"use client"
import React from "react";
import { useState, type FormEvent } from "react";
import { getProviders, signIn } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { demoAccounts } from "@/lib/auth/demoAccounts";
import { timesheetRoles } from "@/lib/auth/timesheetRoles";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useShowPassword } from "@/app/hook/useShowPassword";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export default function Login() {
const { showPassword, toggle, inputType } = useShowPassword();
    const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { data: providers } = useQuery({ queryKey: ["sign-in-providers"], queryFn: getProviders });

  async function handleDemoLogin(account: string) {
    setLoading(true);
    setError("");
    try {
      const result = await signIn("demo", { account, redirect: false });
      if (!result?.ok || result.error) {
        setError("Could not sign in to the demo account.");
        setLoading(false);
        return;
      }
      router.replace("/tasks-timesheets");
      router.refresh();
    } catch {
      setError("Could not sign in to the demo account.");
      setLoading(false);
    }
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {

    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      const result = await signIn("credentials", {
        identifier: email,
        password,
        callbackUrl: "/dashboard",
        redirect: false,
      });

      if (!result?.ok || result.error) {
        setError("Invalid email or password");
        setLoading(false);
        return;
      }

      router.replace("/dashboard");
      router.refresh();

    } catch {

      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }



  return (
    <div className="w-full min-h-dvh bg-white dark:bg-black">

      <div className="grid grid-cols-1 md:grid-cols-2 min-h-dvh">

     
        <div
          className="
            hidden md:flex
            items-center justify-center
            w-full min-w-0
            bg-secondary/50 text-white
          "
        >
          <div className=" flex gap-2 justify-center items-center">
            <div className="rounded-full bg-green-600 p-4">
              <span className="text-base">AD</span>
            </div>
           <div className="flex flex-col  leading-tight justify-center items-center">
            <h1 className="text-slate-800 text-lg">
              Login Name.
            </h1>
            <p className="text-sm text-gray-600 self-start">MSP Admin</p>
            </div>
          </div>
        </div>

      
        <div
          className="
            flex items-center justify-center
            w-full min-w-0 p-6
          "
        >
          <div className="flex flex-col gap-5 w-full max-w-md">

            <div className="space-y-2">
              <h1 className="text-3xl font-semibold">
                Welcome back
              </h1>

              <p className="text-sm text-gray-500">
                Sign in to your HRMS workspace.
              </p>
            </div>

            <button
              type="button"
              disabled={loading}
              className="
                w-full border flex gap-2 border-gray-300
                rounded-lg justify-center items-center py-3
                hover:bg-gray-100
                dark:hover:bg-gray-900
              "
            >
             <Image src={"/google.png"} alt="google" width={100} height={100} className="w-4 h-4"/> Continue with Google
            </button>

           
            <div className="flex items-center gap-4">
              <div className="flex-1 border-t border-gray-300" />

              <span className="text-sm text-gray-500">
                or
              </span>

              <div className="flex-1 border-t border-gray-300" />
            </div>

           
            {/* <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg p-3"
              />
            </div>

          
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border rounded-lg p-3"
              />
            </div> */}


        {error && (
          <div className="
            bg-red-100 text-red-600
            rounded-md p-3 text-sm
          ">
            {error}
          </div>
        )}
    <form
        onSubmit={handleLogin}
        aria-busy={loading}
        className="
          flex flex-col gap-5
          w-full max-w-md
          border rounded-xl p-8
        "
      >
        <div className="flex flex-col gap-2">

          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="string"
            disabled={loading}
            value={email}
            autoComplete="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="border rounded-lg p-3 w-full"
            required
          />

        </div>

        <div className="flex flex-col gap-2 relative">
           

          <label htmlFor="password">Password</label>

          <input
            id="password"
            type={inputType}
            disabled={loading}
            value={password}
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="border rounded-lg p-3 w-full"
            required
          />

      <button
        type="button"
        disabled={loading}
        onClick={toggle}
        className="absolute right-3 top-12  text-sm text-black"
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? <Eye size={18} /> : <EyeOff size={18}/>}
      </button>

        
        </div>

               <button
          type="submit"
          disabled={loading}
          className="
            inline-flex items-center justify-center gap-2
            bg-blue-600 text-white
            rounded-lg py-3
            hover:bg-blue-700
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >
          {loading && <Loader2 size={18} aria-hidden="true" className="animate-spin" />}
          {loading ? "Signing in..." : "Sign In"}
        </button>
</form>
            {/* {providers?.demo && (
              <section aria-labelledby="demo-accounts" className="w-full space-y-2">
                <h2 id="demo-accounts" className="text-sm font-semibold">Development accounts</h2>
                <ul className="divide-y divide-secondary/15 rounded-lg border border-secondary/20">
                  {demoAccounts.map(account => (
                    <li key={account.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{account.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{timesheetRoles[account.role]}</p>
                      </div>
                      <button type="button" disabled={loading} aria-label={`Sign in as ${account.name}`}
                        onClick={() => void handleDemoLogin(account.username)}
                        className="min-h-10 rounded-lg border border-secondary/30 px-3 py-1.5 text-sm font-medium hover:bg-secondary/10 disabled:opacity-50">
                        Sign in
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )} */}
          </div>
        </div>
      </div>

    </div>
  );
}
