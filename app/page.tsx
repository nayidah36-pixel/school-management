import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Top bar */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            S
          </span>
          <span className="text-lg font-bold text-slate-800 dark:text-slate-100">
            School MS
          </span>
        </div>
        <nav className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/auth/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Sign in
          </Link>
        </nav>
      </header>

      {/* Hero with school background */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/70 to-slate-900/40" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-200 backdrop-blur">
            School Management Portal
          </p>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-white md:text-5xl">
            A calmer way to run your school day.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-200">
            One place for administrators, teachers, students, and parents —
            attendance, grades, classes, and progress, all in sync.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/auth/login"
              className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white shadow-sm hover:bg-indigo-500"
            >
              Sign in to your portal
            </Link>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Admin",
              text: "Manage students, teachers, classes, and enrollments in one dashboard.",
            },
            {
              title: "Teacher",
              text: "Mark attendance and record grades in seconds, by class and student.",
            },
            {
              title: "Student & Parent",
              text: "See grades and attendance as they happen — no waiting for reports.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700"
            >
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                {f.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* School imagery band */}
      <section className="relative overflow-hidden">
        <div
          className="h-56 bg-cover bg-center md:h-72"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-indigo-900/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="px-6 text-center text-xl font-semibold text-white md:text-2xl">
            Books, classes, and community — organized in one place.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} School MS Portal
        </div>
      </footer>
    </div>
  );
}