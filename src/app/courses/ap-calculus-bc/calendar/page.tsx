import { StudyCalendar } from "@/components/StudyCalendar";

export default function CalendarPage() {
  return (
    <main className="grid gap-5">
      <section className="card-surface rounded-lg p-6">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[color:var(--muted)]">Calendar generator</p>
        <h1 className="mt-2 text-4xl font-black">Study Calendar</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[color:var(--muted)]">
          Schedule readiness first when needed, then AP Calculus BC Units 1-10 with heavier weighting for Units 6, 9, and 10, weekly FRQs, mixed review, buffer blocks, and final two-week review.
        </p>
      </section>
      <StudyCalendar />
    </main>
  );
}
