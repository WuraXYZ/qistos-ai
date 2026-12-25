import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getOrganizationWorkspaceState } from "@/lib/workspace-database";
import { QistosApp } from "@/components/QistosApp";

export default async function WorkspacePage() {
  await auth.protect();
  const { orgId, sessionId } = await auth();

  if (!orgId) {
    if (sessionId) {
      const clerk = await clerkClient();
      await clerk.sessions.revokeSession(sessionId);
    }
    redirect("/sign-in?error=account_not_enabled");
  }

  if (!process.env.MONGODB_URI) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f7f9f8] px-5">
        <section className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-[#101820]">Workspace storage is not configured</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Add <code className="rounded bg-slate-100 px-1">MONGODB_URI</code> and optionally{" "}
            <code className="rounded bg-slate-100 px-1">MONGODB_DB</code> to the server environment,
            then restart the app. No demo records are copied into this workspace.
          </p>
        </section>
      </main>
    );
  }

  const initialState = await getOrganizationWorkspaceState(orgId);
  return <QistosApp initialState={initialState} mode="workspace" />;
}
