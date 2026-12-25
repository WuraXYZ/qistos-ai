import "server-only";
import { auth } from "@clerk/nextjs/server";

export async function getWorkspaceOrganization() {
  const { isAuthenticated, orgId } = await auth();
  if (!isAuthenticated) {
    return { ok: false as const, status: 401, error: "Authentication required." };
  }
  if (!orgId) {
    return {
      ok: false as const,
      status: 403,
      error: "Select an organization to access its workspace.",
    };
  }

  return { ok: true as const, organizationId: orgId };
}

export async function getWorkspaceAdministrator() {
  const { isAuthenticated, userId, orgId, has } = await auth();
  if (!isAuthenticated || !userId) {
    return { ok: false as const, status: 401, error: "Authentication required." };
  }
  if (!orgId) {
    return {
      ok: false as const,
      status: 403,
      error: "Select an organization to manage workspace access.",
    };
  }
  if (!has({ role: "org:admin" })) {
    return { ok: false as const, status: 403, error: "Organization administrator access required." };
  }

  return { ok: true as const, organizationId: orgId, userId };
}
