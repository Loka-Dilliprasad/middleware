"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getUserByPhone, TENANTS } from "@/lib/mock-data";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1: Phone, 2: OTP
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      setError("Please enter a valid phone number");
      return;
    }
    setError("");
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setStep(2);
      setLoading(false);
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== "1234") {
      setError("Invalid OTP. Use 1234 for testing.");
      return;
    }
    setError("");
    setLoading(true);

    // Simulate verification
    setTimeout(() => {
      const lastIndex = parseInt(localStorage.getItem("login_counter") || "-1");
      const nextIndex = (lastIndex + 1) % TENANTS.length;
      localStorage.setItem("login_counter", nextIndex.toString());
      
      const tenant = TENANTS[nextIndex];
      
      if (tenant) {
        const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000";
        
        // Determine the target URL
        // In production, we'd prefer the custom domain. 
        // For local testing, we might want to use the subdomain of the current host.
        let targetHost = tenant.domain;
        
        // Fallback or local dev override
        if (!targetHost || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
          targetHost = `${tenant.slug}.${rootDomain}`;
        }

        window.location.href = `http://${targetHost}`;
      } else {
        setError("Error assigning tenant.");
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] p-4 text-slate-900">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] transition-all duration-300">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3c1.72 0 3.347.433 4.775 1.2a10 10 0 014.771 8.59c0 1.24-.227 2.427-.64 3.526m-1.835-3.526a6 6 0 0110.174 0M12 11a3 3 0 100-6 3 3 0 000 6z" />
            </svg>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight">SaaS Portal</h2>
          <p className="mt-2 text-sm text-slate-500">
            {step === 1 ? "Enter your mobile number to sign in" : "We've sent a code to your phone"}
          </p>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100 animate-pulse">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={step === 1 ? handleSendOtp : handleVerifyOtp}>
          {step === 1 ? (
            <div className="space-y-4">
              <label htmlFor="phone" className="block text-sm font-semibold text-slate-700">Mobile Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-medium">+91</span>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="block w-full rounded-2xl border-0 bg-slate-50 py-4 pl-14 pr-4 text-slate-900 ring-1 ring-inset ring-slate-200 transition-all placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
                  placeholder="9999999999"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-center">
              <label htmlFor="otp" className="block text-sm font-semibold text-slate-700">Verification Code</label>
              <input
                id="otp"
                type="text"
                required
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="block w-full tracking-[1em] text-center rounded-2xl border-0 bg-slate-50 py-4 text-2xl font-bold text-slate-900 ring-1 ring-inset ring-slate-200 transition-all focus:bg-white focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
                placeholder="----"
              />
              <p className="text-xs text-slate-400">Hint: Use any number + 1234. Round-robin will cycle domains.</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`group relative flex w-full justify-center rounded-2xl bg-indigo-600 py-4 text-sm font-bold text-white transition-all hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <svg className="h-5 w-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              step === 1 ? "Send OTP" : "Verify & Sign In"
            )}
          </button>

          {step === 2 && (
            <button
              id="back-button"
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
            >
              Change mobile number
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
