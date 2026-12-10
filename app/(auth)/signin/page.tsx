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

"use client";
import React from "react";
import { useState, type FormEvent } from "react";
import { getProviders, signIn } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { demoAccounts } from "@/lib/auth/demoAccounts";
import { canManageProjects, timesheetRoles } from "@/lib/auth/timesheetRoles";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useShowPassword } from "@/app/hook/useShowPassword";
import { ArrowRight, ChevronDown, Eye, EyeOff, Loader2, LockKeyhole, User } from "lucide-react";

export default function Login() {
  const { showPassword, toggle, inputType } = useShowPassword();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [demoAccountsOpen, setDemoAccountsOpen] = useState(false);
  const { data: providers } = useQuery({
    queryKey: ["sign-in-providers"],
    queryFn: getProviders,
  });

  async function handleDemoLogin(account: string) {
    const selectedAccount = demoAccounts.find((demoAccount) => demoAccount.username === account);
    setLoading(true);
    setError("");
    try {
      const result = await signIn("demo", { account, redirect: false });
      if (!result?.ok || result.error) {
        setError("Could not sign in to the demo account.");
        setLoading(false);
        return;
      }
      router.replace(
        selectedAccount && canManageProjects(selectedAccount.role)
          ? "/project-management"
          : "/tasks-timesheets",
      );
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
  const loginFeatures = [
    {
      id: 1,
      title: "Project-Scoped Tasks & Budgets",
      description:
        "Assign billable work packages, track remaining hours, and enforce task linkage across active sprints.",
    },
    {
      id: 2,
      title: "Synced Weekly Matrix & Daily Sheets",
      description:
        "Daily time logs roll directly into weekly allocations with transparent two-stage PM and HR review.",
    },
    {
      id: 3,
      title: "Leave, Attendance & Employee Onboarding",
      description:
        "Manage PTO balances, daily attendance check-ins, and verified onboarding records in one directory.",
    },
  ];

  return (
    <div className="w-full min-h-dvh bg-white dark:bg-black">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-dvh">
        <div className="hidden min-h-0 w-full min-w-0 flex-col overflow-y-auto bg-[#11251b] p-6 text-white md:flex lg:px-10 lg:py-10 xl:px-[58px] xl:py-11">
          <header className="flex w-full shrink-0 items-center justify-between gap-4">
            <div className="flex shrink-0 items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary/40">
                {/* <Leaf size={22} aria-hidden="true" /> */}
                <Image
                  src={"/iprotects_logo_2.png"}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-6 h-6"
                />
              </span>
              <span className="text-2xl font-bold tracking-tight">
                iProtecs
              </span>
            </div>

            <p className="text-right text-sm text-[#a5c4ca]">
              Workforce, Projects &amp; Time
            </p>
          </header>

          <div className="flex w-full max-w-[640px] flex-1 flex-col justify-center py-10">
            <div>
              <h1 className="text-3xl font-semibold leading-[1.25] tracking-tight lg:text-4xl">
                One place for project delivery,
                <br />
                timesheets, and team operations.
              </h1>

              <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[#a5c4ca]">
                Built for engineering leads, HR teams, and contributors to log
                daily work accurately, track project budgets, and streamline
                payroll sign-offs.
              </p>
            </div>

            <div className="mt-10 w-full divide-y divide-white/10 border-y border-white/10 lg:mt-12">
              {loginFeatures.map((feature) => (
                <div
                  key={feature.id}
                  className="flex flex-col gap-1.5 py-4 lg:py-5"
                >
                  <h2 className="text-base font-semibold">
                    {String(feature.id).padStart(2, "0")}. {feature.title}
                  </h2>
                  <p className="text-sm leading-6 text-[#a5c4ca]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <footer className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#a5c4ca]">
            <span>Role-based access control</span>
            <span aria-hidden="true">&#183;</span>
            <span>Two-stage approval audit trail</span>
          </footer>
        </div>

        <div
          className="
            relative flex min-h-dvh flex-col items-center justify-center
            w-full min-w-0 p-6 md:p-10 lg:px-12 lg:py-14
          "
        >
          <div className="space-y-2 max-w-md">
            <h1 className="text-4xl font-semibold">
              Welcome Back
            </h1>

            {/* <p className="text-sm text-gray-500">
              Use your employee username or work email to access timesheets,
              project tasks, and leave tracking.
            </p> */}
          </div>
          <div className="flex flex-col gap-5 w-full max-w-md p-10">
         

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
              <div
                className="
            bg-red-100 text-red-600
            rounded-md p-3 text-sm
          "
              >
                {error}
              </div>
            )}
            <form
              onSubmit={handleLogin}
              aria-busy={loading}
              className="
          flex flex-col gap-5
          w-full max-w-md
           rounded-xl
        "
            >
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[15px] font-medium">Username or Work Email</label>

                <div className="relative">
                  <input
                    id="email"
                    type="text"
                    disabled={loading}
                    value={email}
                    autoComplete="username"
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your username or email"
                    className="w-full rounded-lg border border-gray-300 bg-background py-2 pl-10 pr-11 px-3 outline-none transition-colors focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/30 disabled:cursor-not-allowed disabled:opacity-60"
                    required
                  />
                  <User
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="password" className="text-[15px] font-medium">Password</label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    id="password"
                    type={inputType}
                    disabled={loading}
                    value={password}
                    autoComplete="current-password"
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-gray-300 bg-background py-2 pl-10 pr-11 outline-none transition-colors focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/30 disabled:cursor-not-allowed disabled:opacity-60"
                    required
                  />

                  <button
                    type="button"
                    disabled={loading}
                    onClick={toggle}
                    className="absolute inset-y-0 right-0 flex items-center justify-center rounded-r-lg px-3 text-gray-500 transition-colors hover:text-secondary focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-controls="password"
                    aria-pressed={showPassword}
                  >
                    {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="
            inline-flex items-center justify-center gap-2
            bg-secondary text-white
            rounded-lg py-3
            hover:bg-secondary/90
            focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:ring-offset-2
            text-sm font-semibold
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
              >
                {loading && (
                  <Loader2
                    size={18}
                    aria-hidden="true"
                    className="animate-spin"
                  />
                )}
                {loading ? "Logging in..." : "Login In"}
                <ArrowRight size={18} />
              </button>


            </form>

            <div className="flex items-center gap-4">
              <div className="flex-1 border-t border-gray-300" />

              <span className="text-sm text-gray-500">or</span>

              <div className="flex-1 border-t border-gray-300" />
            </div>

               <button
              type="button"
              disabled={loading}
              className="
                w-full max-w-md border flex gap-2 border-gray-300
                rounded-lg justify-center items-center py-2
                hover:bg-gray-100
                dark:hover:bg-gray-900
              "
            >
              <Image
                src={"/google.png"}
                alt="google"
                width={100}
                height={100}
                className="w-4 h-4"
              />{" "}
              Continue with Google
            </button>

            
            {providers?.demo && (
              <section aria-labelledby="demo-accounts" className="w-full space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <h2 id="demo-accounts" className="text-sm font-semibold">Development accounts</h2>
                  <button
                    type="button"
                    disabled={loading}
                    aria-label={demoAccountsOpen ? "Hide development accounts" : "Show development accounts"}
                    aria-expanded={demoAccountsOpen}
                    aria-controls="demo-account-list"
                    onClick={() => setDemoAccountsOpen((open) => !open)}
                    className="grid size-9 shrink-0 place-items-center rounded-lg text-gray-600 transition-colors hover:bg-secondary/10 focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50 dark:text-gray-300"
                  >
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`transition-transform ${demoAccountsOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
                <ul
                  id="demo-account-list"
                  hidden={!demoAccountsOpen}
                  className="divide-y divide-secondary/15 rounded-lg border border-secondary/20"
                >
                  {demoAccounts.map(account => (
                    <li key={account.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{account.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{timesheetRoles[account.role]}</p>
                      </div>
                      <button type="button" disabled={loading} aria-label={`Sign in as ${account.name}`}
                        onClick={() => void handleDemoLogin(account.username)}
                        className="min-h-10 rounded-lg border border-secondary/30 px-3 py-1.5 text-sm font-medium hover:bg-secondary/10 disabled:opacity-50">
                        Login in
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

          </div>
            {/* <footer className="absolute bottom-6 left-6 flex shrink-0 flex-wrap gap-x-4 gap-y-1 text-sm text-[#a5c4ca] md:bottom-10 md:left-10 lg:bottom-14 lg:left-12">
            <span>Role-based access control</span>
            <span aria-hidden="true">&#183;</span>
            <span>Two-stage approval audit trail</span>
          </footer> */}
        </div>

        </div>
      </div>

  );
}
