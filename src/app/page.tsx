import { getWorkspaceState } from "@/lib/store";
import { QistApp } from "@/components/QistApp";

export default function HomePage() {
  const initialState = getWorkspaceState();
  return <QistApp initialState={initialState} />;
}
