import type { Metadata } from "next";

import ThemeProvider from
  "@/components/providers/ThemeProvider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Tree Shop",
  description: "Tailwind CSS Tutorial",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}