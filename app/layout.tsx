import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "KGB AI Agent",
  description: "Hackathon demo — chat with an AI agent",
};

/**
 * Root layout: wraps the app with HTML and body.
 * Global styles are imported from styles/globals.css.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
