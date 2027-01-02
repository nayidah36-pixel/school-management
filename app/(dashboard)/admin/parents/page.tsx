import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';
import { deleteParentAction } from './actions';

export default async function ParentsPage() {
  await requireRole(['ADMIN']);

  const parents = await db.orm.Parent.all();
  const users = await db.orm.User.all();
  const parentStudents = await db.orm.ParentStudent.all();
  const students = await db.orm.Student.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));
  const studentUserMap = new Map(students.map((s) => [s.id, s.userId]));

  const childrenForParent = (parentId: string) =>
    parentStudents
      .filter((ps) => ps.parentId === parentId)
      .map((ps) => {
        const userId = studentUserMap.get(ps.studentId);
        return userId ? userMap.get(userId) ?? ps.studentId : ps.studentId;
      });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Parents
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {parents.length} parent{parents.length === 1 ? '' : 's'}
          </p>
        </div>
        <Link
          href="/admin/parents/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          Add parent
        </Link>
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        {parents.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            No parents yet. Add the first parent to get started.
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="px-4 py-3 font-medium">Parent</th>
                <th className="px-4 py-3 font-medium">Children</th>
                <th className="px-4 py-3 font-medium">ID</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {parents.map((p) => {
                const children = childrenForParent(p.id);
                return (
                  <tr
                    key={p.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50"
                  >
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                      {userMap.get(p.userId) ?? p.userId}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                      {children.length > 0 ? (
                        children.join(', ')
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">
                          No children linked
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400 dark:text-slate-500">
                      {p.id}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/parents/${p.id}/edit`}
                          className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                          Edit
                        </Link>
                        <form action={deleteParentAction}>
                          <input type="hidden" name="id" value={p.id} />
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