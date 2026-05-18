"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/courses/ap-calculus-bc", label: "Roadmap" },
  { href: "/courses/ap-calculus-bc/precalc-readiness", label: "Readiness" },
  { href: "/courses/ap-calculus-bc/resources", label: "Resources" },
  { href: "/courses/ap-calculus-bc/practice", label: "MCQ + FRQ" },
  { href: "/courses/ap-calculus-bc/calendar", label: "Calendar" },
];

export function CourseNav() {
  const pathname = usePathname();

  return (
    <nav className="mb-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5" aria-label="AP Calculus BC navigation">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg border px-4 py-3 text-center text-sm font-black transition ${
              active
                ? "border-[color:var(--green)] bg-[color:var(--green)] text-white shadow-lg shadow-green-900/10"
                : "border-[color:var(--line)] bg-[#fff8e8]/80 text-[color:var(--muted)] hover:border-[color:var(--green)] hover:text-[color:var(--foreground)]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
