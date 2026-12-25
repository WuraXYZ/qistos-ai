"use client";

import { useState } from "react";
import { Mail, UserPlus } from "lucide-react";

export function TeamTab() {
  const [emailAddress, setEmailAddress] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  const sendInvitation = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setSending(true);

    try {
      const response = await fetch("/api/workspace/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailAddress }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send this invitation.");

      setEmailAddress("");
      setMessage({ type: "success", text: `Invitation sent to ${result.emailAddress}.` });
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Unable to send this invitation.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#101820]">Team access</h1>
        <p className="mt-1 text-sm text-slate-500">
          Invite a teammate to join this Qistos workspace.
        </p>
      </div>

      <section className="max-w-xl rounded-xl border border-slate-200/80 bg-white p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
            <Mail aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-[#101820]">Invite a member</h2>
            <p className="text-xs text-slate-500">They will receive an invitation to sign in.</p>
          </div>
        </div>

        <form onSubmit={sendInvitation} className="space-y-4">
          <div>
            <label htmlFor="team-invite-email" className="text-xs font-medium text-slate-700">
              Email address
            </label>
            <input
              id="team-invite-email"
              type="email"
              autoComplete="email"
              required
              value={emailAddress}
              onChange={(event) => setEmailAddress(event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              placeholder="teammate@example.com"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 rounded-lg bg-[#101820] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            <UserPlus aria-hidden="true" className="h-4 w-4 text-[#2dd4a7]" />
            {sending ? "Sending invitation..." : "Send invitation"}
          </button>
        </form>

        {message && (
          <p
            role={message.type === "error" ? "alert" : "status"}
            className={`mt-4 rounded-lg px-3 py-2 text-xs ${
              message.type === "error"
                ? "border border-red-200 bg-red-50 text-red-800"
                : "border border-emerald-200 bg-emerald-50 text-emerald-900"
            }`}
          >
            {message.text}
          </p>
        )}
      </section>
    </div>
  );
}
