import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "@/components/dashboard/SignOutButton";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your BidCrafter dashboard.",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Extra safety — middleware should handle this, but defense-in-depth
  if (!user) {
    redirect("/login");
  }

  const fullName =
    user.user_metadata?.full_name || user.email?.split("@")[0] || "User";
  const memberSince = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* Welcome Header */}
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-2">
          Dashboard
        </p>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          Welcome back, {fullName}
        </h1>
        <p className="mt-2 text-slate-400">
          Here&apos;s your account overview and session details.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-lg font-bold">
              {fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-white">{fullName}</p>
              <p className="text-sm text-slate-400">{user.email}</p>
            </div>
          </div>
          <div className="h-px bg-white/10" />
          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Member since</span>
              <span className="text-slate-300">{memberSince}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Auth provider</span>
              <span className="text-slate-300 capitalize">
                {user.app_metadata?.provider || "email"}
              </span>
            </div>
          </div>
        </div>

        {/* Session Info Card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white">Active Session</p>
              <p className="text-sm text-emerald-400">Authenticated</p>
            </div>
          </div>
          <div className="h-px bg-white/10" />
          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">User ID</span>
              <span className="text-slate-300 font-mono text-xs truncate max-w-[140px]">
                {user.id}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Email verified</span>
              <span className="text-slate-300">
                {user.email_confirmed_at ? "Yes" : "No"}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white">Quick Actions</p>
              <p className="text-sm text-slate-400">Manage your session</p>
            </div>
          </div>
          <div className="h-px bg-white/10" />
          <div className="space-y-2">
            <SignOutButton />
          </div>
        </div>
      </div>

      {/* Info banner */}
      <div className="mt-10 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-white mb-1">Server-Side Rendered</p>
            <p className="text-sm text-slate-400 leading-relaxed">
              This dashboard is a React Server Component. Your session data was fetched
              server-side using <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-xs font-mono">supabase.auth.getUser()</code> — no
              client-side JavaScript needed for data fetching. The sign-out button is
              the only client component on this page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
