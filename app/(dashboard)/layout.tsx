import { verifySession } from '@/lib/dal';
import { logoutAction } from '@/lib/logout-action';
import { SidebarLink } from '@/components/sidebar-link';
import { ThemeToggle } from '@/components/theme-toggle';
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
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <aside className="flex w-60 flex-col border-r border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-700">
          <div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
              School MS
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Management Portal
            </p>
          </div>
          <ThemeToggle />
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3 py-3 text-sm">
          <SidebarLink
            href={`/${role}`}
            exact
            icon={<HomeIcon className="h-4 w-4" />}
          >
            Dashboard
          </SidebarLink>

          {session.role === 'ADMIN' && (
            <>
              <SidebarLink
                href="/admin/students"
                icon={<UsersIcon className="h-4 w-4" />}
              >
                Students
              </SidebarLink>
              <SidebarLink
                href="/admin/teachers"
                icon={<TeacherIcon className="h-4 w-4" />}
              >
                Teachers
              </SidebarLink>
              <SidebarLink
                href="/admin/classes"
                icon={<SchoolIcon className="h-4 w-4" />}
              >
                Classes
              </SidebarLink>
              <SidebarLink
              href="/admin/parents"
              icon= {<UsersIcon className="h-4 w-4"/>}
              >
                Parents
              </SidebarLink>
            </>
          )}

          {session.role === 'TEACHER' && (
            <>
              <SidebarLink
                href="/teacher/attendance"
                icon={<CheckIcon className="h-4 w-4" />}
              >
                Attendance
              </SidebarLink>
              <SidebarLink
                href="/teacher/grades"
                icon={<ClipboardIcon className="h-4 w-4" />}
              >
                Grades
              </SidebarLink>
            </>
          )}
        </nav>

        <div className="border-t border-slate-100 p-4 dark:border-slate-700">
          <p className="truncate text-xs text-slate-600 dark:text-slate-300">
            {session.email}
          </p>
          <form action={logoutAction} className="mt-2">
            <button
              type="submit"
              className="w-full rounded-md border border-slate-200 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="flex-1 p-6 dark:bg-slate-900">{children}</main>
    </div>
  );
}