import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';

export default async function StudentsPage() {
  await requireRole(['ADMIN']);

  const students = await db.orm.Student.all();
  const users = await db.orm.User.all();
  const classes = await db.orm.Class.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));
  const classMap = new Map(classes.map((c) => [c.id, c.name]));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Students</h1>
          <p className="mt-1 text-sm text-slate-600">
            {students.length} student{students.length === 1 ? '' : 's'} enrolled
          </p>
        </div>
        <Link
          href="/admin/students/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
        >
          Add student
        </Link>
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
        {students.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">
            No students yet. Add the first student to get started.
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Class</th>
                <th className="px-4 py-3 font-medium">ID</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                >
                  <td className="px-4 py-3 font-medium text-slate-800">
                    <Link 
                    href={`/admin/students/${s.id}`}
    className="text-indigo-600 hover:underline"
  ></Link>
                    {userMap.get(s.userId) ?? s.userId}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {s.classId ? (classMap.get(s.classId) ?? s.classId) : (
                      <span className="text-slate-400">Unassigned</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">
                    {s.id}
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