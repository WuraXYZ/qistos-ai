import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";

export default function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#f7faf8] px-5 py-10 text-[#0c1a16] sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl flex-col justify-center">
        <Link href="/" className="mb-8 inline-flex w-fit items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#101820] font-arabic text-lg font-bold text-[#2dd4a7]">
            ق
          </span>
          <span className="text-lg font-semibold tracking-tight">Qistos</span>
        </Link>

        <Suspense>
          <SignInPanel searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function SignInPanel({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:grid-cols-[1fr_1.05fr]">
      <section className="flex flex-col justify-center bg-[#101820] px-7 py-9 text-white sm:px-10 sm:py-12">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Sign in</h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
          Sign in to continue to your Qistos workspace.
        </p>
      </section>

      <section
        aria-label="Sign in to Qistos"
        className="flex flex-col items-center justify-center px-5 py-8 sm:px-8 sm:py-10"
      >
        {error === "account_not_enabled" && (
          <p
            role="alert"
            className="mb-5 w-full max-w-sm rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
          >
            Your account isn&apos;t enabled yet. Contact Qistos to request access.
          </p>
        )}
        <Suspense>
          <SignIn forceRedirectUrl="/workspace" />
        </Suspense>
      </section>
    </div>
  );
}
