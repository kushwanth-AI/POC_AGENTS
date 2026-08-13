import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apollo Hospitals — AI Agent Platform",
  description: "From Prompt Engineering to Graph Engineering — Building the next generation of intelligent, autonomous enterprise workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-[#0a0e1a]">
        {children}
      </body>
    </html>
  );
}
