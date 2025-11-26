import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Review Service Dashboard",
  description: "Manage your customer reviews and surveys.",
};

import { ToastProvider } from "@/components/ui/Toast";

import { SessionProvider } from '@/components/providers/SessionProvider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body>
        <SessionProvider>
          <ToastProvider>
            <div className="app-root">
              {children}
            </div>
          </ToastProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
