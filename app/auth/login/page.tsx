import { LoginForm } from './login-form';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Left: school imagery */}
      <div className="relative hidden w-1/2 lg:block">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/85 via-slate-900/75 to-slate-900/60" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              S
            </span>
            <span className="text-lg font-bold text-white">School MS</span>
          </Link>

          <div>
            <h2 className="max-w-md text-3xl font-extrabold leading-tight text-white">
              Welcome back to your school portal.
            </h2>
            <p className="mt-3 max-w-md text-slate-200">
              Attendance, grades, classes, and progress — all in one calm,
              organized place.
            </p>
          </div>

          <p className="text-xs text-slate-300">
            Admin · Teacher · Student · Parent
          </p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                S
              </span>
              <span className="text-lg font-bold text-slate-800 dark:text-slate-100">
                School MS
              </span>
            </Link>
            <ThemeToggle />
          </div>

          <div className="mb-2 hidden justify-end lg:flex">
            <ThemeToggle />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Sign in
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Enter the email linked to your school account.
          </p>

          <div className="mt-8">
            <LoginForm />
          </div>

          <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Need an account? Contact your school administrator.
          </p>

          <p className="mt-4 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}