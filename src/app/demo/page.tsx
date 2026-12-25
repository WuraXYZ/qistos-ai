import { getWorkspaceState } from "@/lib/store";
import { QistosApp } from "@/components/QistosApp";

export default function DemoConsolePage() {
  const initialState = getWorkspaceState();
  return <QistosApp initialState={initialState} />;
}
