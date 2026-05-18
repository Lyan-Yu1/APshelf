import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "AP Shelf",
  description: "AP Calculus BC self-study planner and resource library.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${fraunces.variable} antialiased`}>
        <div className="mx-auto min-h-screen w-full max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <header className="mb-5 flex flex-col gap-4 border-b border-[color:var(--line)] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <Link href="/courses/ap-calculus-bc" className="group">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[color:var(--muted)]">
                Self-study workspace
              </p>
              <h1 className="mt-1 text-5xl font-black tracking-normal text-[color:var(--foreground)] sm:text-6xl">
                AP Shelf
              </h1>
            </Link>
            <p className="max-w-xl text-sm font-medium leading-6 text-[color:var(--muted)]">
              AP Calculus BC roadmap, AP Precalculus readiness, embedded playlists, FRQ/MCQ practice, and an editable study calendar.
            </p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
