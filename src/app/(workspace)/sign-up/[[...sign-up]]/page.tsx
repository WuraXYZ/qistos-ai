import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-[#f7faf8] px-5 py-10 text-[#0c1a16] sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-center">
        <Link href="/" className="mb-8 inline-flex w-fit items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#101820] font-arabic text-lg font-bold text-[#2dd4a7]">
            ق
          </span>
          <span className="text-lg font-semibold tracking-tight">Qistos</span>
        </Link>
        <div className="mx-auto w-full max-w-2xl rounded-3xl border border-slate-200 bg-white px-5 py-8 shadow-xl shadow-slate-900/5 sm:px-8 sm:py-10">
          <div className="mb-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Qistos Workspace
            </p>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Complete your invitation
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
              Use the invitation link sent to your email to finish setting up access.
            </p>
          </div>
          <div className="flex justify-center">
            <Suspense>
              <SignUp forceRedirectUrl="/workspace" />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
