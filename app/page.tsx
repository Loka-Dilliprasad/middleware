import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white p-6 text-slate-900">
      <main className="max-w-4xl text-center">
        <h1 className="text-6xl font-black tracking-tight sm:text-7xl">
          Multi-Domain <span className="text-indigo-600">SaaS</span> Solution
        </h1>
        <p className="mt-8 text-xl text-slate-600">
          Experience a professional, multi-tenant environment with mobile OTP authentication and automated round-robin routing across three distinct individual domains.
        </p>
      
        <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <Link
            href="/login"
            className="rounded-full bg-slate-900 px-10 py-4 text-lg font-bold text-white transition-all hover:bg-slate-800 hover:scale-105 active:scale-95 shadow-xl shadow-slate-200"
          >
            Go to Login
          </Link>
          <a
            href="https://github.com"
            className="rounded-full border border-slate-200 bg-white px-10 py-4 text-lg font-bold transition-all hover:bg-slate-50"
          >    
            Documentation
          </a>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            { title: "Mobile OTP", desc: "Secure authentication using mobile numbers and one-time passwords." },
            { title: "Multi-Domain", desc: "Isolate tenant data and UI with dedicated subdomains and rewrites." },
            { title: "Dynamic UI", desc: "Clean, consistent dashboard that adapts to each tenant's branding." }
          ].map((feature) => (
            <div key={feature.title} className="p-6 text-left rounded-3xl border border-slate-100 bg-slate-50/50">
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-2 text-slate-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
