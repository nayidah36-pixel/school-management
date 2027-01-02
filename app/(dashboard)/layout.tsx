import { verifySession } from '@/lib/dal';
import { logoutAction } from '@/lib/logout-action';
import { DashboardShell } from '@/components/dashboard-shell';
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

  const navItems = [
    {
      href: `/${role}`,
      label: 'Dashboard',
      exact: true,
      icon: <HomeIcon className="h-4 w-4" />,
    },
    ...(session.role === 'ADMIN'
      ? [
          {
            href: '/admin/students',
            label: 'Students',
            icon: <UsersIcon className="h-4 w-4" />,
          },
          {
            href: '/admin/teachers',
            label: 'Teachers',
            icon: <TeacherIcon className="h-4 w-4" />,
          },
          {
            href: '/admin/classes',
            label: 'Classes',
            icon: <SchoolIcon className="h-4 w-4" />,
          },
          {
            href: '/admin/parents',
            label: 'Parents',
            icon: <UsersIcon className="h-4 w-4" />,
          },
        ]
      : []),
    ...(session.role === 'TEACHER'
      ? [
          {
            href: '/teacher/attendance',
            label: 'Attendance',
            icon: <CheckIcon className="h-4 w-4" />,
          },
          {
            href: '/teacher/grades',
            label: 'Grades',
            icon: <ClipboardIcon className="h-4 w-4" />,
          },
        ]
      : []),
  ];

  return (
    <DashboardShell
      email={session.email}
      role={session.role}
      navItems={navItems}
      logoutAction={logoutAction}
    >
      {children}
    </DashboardShell>
  );
}