import "server-only";
import { MongoClient, type Collection } from "mongodb";
import {
  createEmptyStore,
  getWorkspaceState as toWorkspaceState,
  type InternalStore,
} from "./store";
import type { WorkspaceState } from "./types";

interface WorkspaceDocument extends InternalStore {
  _id: string;
  revision: number;
}

type WorkspaceMutation<T> = (store: InternalStore) => T | null;

const globalForMongo = globalThis as typeof globalThis & {
  __qistosMongoClient?: Promise<MongoClient>;
};

async function getWorkspaceCollection(): Promise<Collection<WorkspaceDocument>> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is required to access Qistos Workspace data.");
  }

  globalForMongo.__qistosMongoClient ??= new MongoClient(uri).connect();
  let client: MongoClient;
  try {
    client = await globalForMongo.__qistosMongoClient;
  } catch (error) {
    globalForMongo.__qistosMongoClient = undefined;
    throw error;
  }
  const database = client.db(process.env.MONGODB_DB || "qistos");
  return database.collection<WorkspaceDocument>("workspace_snapshots");
}

function toStore(document?: WorkspaceDocument | null): InternalStore {
  if (!document) return createEmptyStore();

  return {
    cases: structuredClone(document.cases),
    actions: structuredClone(document.actions),
    charityLedger: structuredClone(document.charityLedger),
    recoveredBonusQAR: document.recoveredBonusQAR,
  };
}

export async function getOrganizationWorkspaceState(
  organizationId: string
): Promise<WorkspaceState> {
  const collection = await getWorkspaceCollection();
  const document = await collection.findOne({ _id: organizationId });
  return toWorkspaceState(toStore(document));
}

export async function updateOrganizationWorkspace<T>(
  organizationId: string,
  mutate: WorkspaceMutation<T>
): Promise<{ result: T | null; state: WorkspaceState }> {
  const collection = await getWorkspaceCollection();

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const current = await collection.findOne({ _id: organizationId });
    const store = toStore(current);
    const result = mutate(store);
    const state = toWorkspaceState(store);

    if (result === null) {
      return { result, state };
    }

    const nextDocument: WorkspaceDocument = {
      _id: organizationId,
      revision: (current?.revision ?? 0) + 1,
      ...store,
    };
    const filter = current
      ? { _id: organizationId, revision: current.revision }
      : { _id: organizationId, revision: { $exists: false } };

    try {
      const saved = await collection.replaceOne(filter, nextDocument, { upsert: true });
      if (saved.matchedCount === 1 || saved.upsertedCount === 1) {
        return { result, state };
      }
    } catch (error) {
      if (
        typeof error !== "object" ||
        error === null ||
        !("code" in error) ||
        error.code !== 11000
      ) {
        throw error;
      }
    }
  }

  throw new Error("Workspace data changed too often to save; retry the operation.");
}
