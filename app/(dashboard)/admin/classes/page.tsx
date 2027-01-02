import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';
import { deleteClassAction } from './actions';

export default async function ClassesPage() {
  await requireRole(['ADMIN']);

  const classes = await db.orm.Class.all();
  const teachers = await db.orm.Teacher.all();
  const classTeachers = await db.orm.ClassTeacher.all();
  const users = await db.orm.User.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));
  const teacherUserMap = new Map(teachers.map((t) => [t.id, t.userId]));

  const teacherLabels = (classId: string) =>
    classTeachers
      .filter((ct) => ct.classId === classId)
      .map((ct) => {
        const userId = teacherUserMap.get(ct.teacherId);
        return userId ? userMap.get(userId) ?? ct.teacherId : ct.teacherId;
      });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Classes
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {classes.length} class{classes.length === 1 ? '' : 'es'}
          </p>
        </div>
        <Link
          href="/admin/classes/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          Add class
        </Link>
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        {classes.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            No classes yet. Add the first class to get started.
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="px-4 py-3 font-medium">Class</th>
                <th className="px-4 py-3 font-medium">Teachers</th>
                <th className="px-4 py-3 font-medium">ID</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((c) => {
                const labels = teacherLabels(c.id);
                return (
                  <tr
                    key={c.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50"
                  >
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                      <Link
                        href={`/admin/classes/${c.id}`}
                        className="text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        {c.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                      {labels.length > 0 ? (
                        labels.join(', ')
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">
                          No teacher
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400 dark:text-slate-500">
                      {c.id}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/classes/${c.id}/edit`}
                          className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                          Edit
                        </Link>
                        <form action={deleteClassAction}>
                          <input type="hidden" name="id" value={c.id} />
                          <button
                            type="submit"
                            className="rounded-md border border-rose-200 px-2.5 py-1 text-xs text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}