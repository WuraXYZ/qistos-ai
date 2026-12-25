import { ClerkProvider } from "@clerk/nextjs";

export default function WorkspaceAuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ClerkProvider>{children}</ClerkProvider>;
}
