import { verifySession } from '@/lib/dal';
import { logoutAction } from '@/lib/logout-action';
import Link from 'next/link';
import {
  HomeIcon,
  UsersIcon,
  TeacherIcon,
  SchoolIcon,
  CheckIcon,
  ClipboardIcon,
} from '@/components/icons';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await verifySession();
  const role = session.role.toLowerCase();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="flex w-60 flex-col border-r border-slate-200 bg-white">
        <div className="border-b border-slate-100 px-5 py-4">
          <p className="text-sm font-bold text-slate-800">School MS</p>
          <p className="text-xs text-slate-500">Management Portal</p>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3 py-3 text-sm">
          <Link
            href={`/${role}`}
            className="flex items-center gap-2 rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100"
          >
            <HomeIcon className="h-4 w-4" />
            Dashboard
          </Link>

          {session.role === 'ADMIN' && (
            <>
              <Link href="/admin/students" className="flex items-center gap-2 rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">
                <UsersIcon className="h-4 w-4" />
                Students
              </Link>
              <Link href="/admin/teachers" className="flex items-center gap-2 rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">
                <TeacherIcon className="h-4 w-4" />
                Teachers
              </Link>
              <Link href="/admin/classes" className="flex items-center gap-2 rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">
                <SchoolIcon className="h-4 w-4" />
                Classes
              </Link>
            </>
          )}

          {session.role === 'TEACHER' && (
            <>
              <Link href="/teacher/attendance" className="flex items-center gap-2 rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">
                <CheckIcon className="h-4 w-4" />
                Attendance
              </Link>
              <Link href="/teacher/grades" className="flex items-center gap-2 rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100">
                <ClipboardIcon className="h-4 w-4" />
                Grades
              </Link>
            </>
          )}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <p className="truncate text-xs text-slate-600">{session.email}</p>
          <form action={logoutAction} className="mt-2">
            <button
              type="submit"
              className="w-full rounded-md border border-slate-200 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}