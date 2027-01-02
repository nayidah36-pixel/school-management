import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';

export default async function AdminDashboard() {
  const session = await requireRole(['ADMIN']);

  const students = await db.orm.Student.all();
  const teachers = await db.orm.Teacher.all();
  const classes = await db.orm.Class.all();
  const grades = await db.orm.Grade.all();
  const users = await db.orm.User.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));
  const classMap = new Map(classes.map((c) => [c.id, c.name]));

  const recentStudents = students.slice(-5).reverse();

  const stats = [
    { label: 'Students', value: students.length, href: '/admin/students' },
    { label: 'Teachers', value: teachers.length, href: '/admin/teachers' },
    { label: 'Classes', value: classes.length, href: '/admin/classes' },
    { label: 'Grades recorded', value: grades.length, href: '/teacher/grades' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Signed in as{' '}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            {session.email}
          </span>
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md dark:bg-slate-800 dark:ring-slate-700"
          >
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {s.label}
            </p>
            <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-slate-100">
              {s.value}
            </p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Quick actions
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/students/new"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Add student
          </Link>
          <Link
            href="/admin/teachers/new"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Add teacher
          </Link>
          <Link
            href="/admin/classes/new"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Add class
          </Link>
          <Link
          href="/admin/parent"
          className = "rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Add Parent
          </Link>
        </div>
      </div>

      {/* Recent students */}
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Recent students
          </h2>
          <Link
            href="/admin/students"
            className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View all
          </Link>
        </div>

        {recentStudents.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No students yet.
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="py-2 font-medium">Student</th>
                <th className="py-2 font-medium">Class</th>
              </tr>
            </thead>
            <tbody>
              {recentStudents.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-slate-100 dark:border-slate-700"
                >
                  <td className="py-2.5 text-slate-800 dark:text-slate-200">
                    {userMap.get(s.userId) ?? s.userId}
                  </td>
                  <td className="py-2.5 text-slate-600 dark:text-slate-400">
                    {s.classId ? (classMap.get(s.classId) ?? s.classId) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}