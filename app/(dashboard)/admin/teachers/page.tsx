import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';

export default async function TeachersPage() {
  await requireRole(['ADMIN']);

  const teachers = await db.orm.Teacher.all();
  const users = await db.orm.User.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Teachers
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {teachers.length} teacher{teachers.length === 1 ? '' : 's'}
          </p>
        </div>
        <Link
          href="/admin/teachers/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
        >
          Add teacher
        </Link>
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        {teachers.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            No teachers yet. Add the first teacher to get started.
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="px-4 py-3 font-medium">Teacher</th>
                <th className="px-4 py-3 font-medium">ID</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((t) => (
                <tr
                  key={t.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50"
                >
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                    {userMap.get(t.userId) ?? t.userId}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400 dark:text-slate-500">
                    {t.id}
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