import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function ClassDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(['ADMIN']);

  const { id } = await params;

  const cls = await db.orm.Class.where({ id }).first();
  if (!cls) notFound();

  const students = await db.orm.Student.where({ classId: cls.id }).all();
  const users = await db.orm.User.all();
  const teachers = await db.orm.Teacher.all();
  const classTeachers = await db.orm.ClassTeacher.where({ classId: cls.id }).all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));
  const teacherUserMap = new Map(teachers.map((t) => [t.id, t.userId]));

  const teacherEmails = classTeachers
    .map((ct) => {
      const userId = teacherUserMap.get(ct.teacherId);
      return userId ? userMap.get(userId) ?? ct.teacherId : ct.teacherId;
    })
    .filter(Boolean);

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin/classes"
          className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          ← Back to classes
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          {cls.name}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {students.length} student{students.length === 1 ? '' : 's'}
          {teacherEmails.length > 0 && (
            <>
              {' '}· Teacher{teacherEmails.length > 1 ? 's' : ''}: {teacherEmails.join(', ')}
            </>
          )}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <div className="px-4 pt-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Students
          </h2>
        </div>

        {students.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            No students assigned to this class yet.
          </p>
        ) : (
          <table className="mt-2 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">ID</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50"
                >
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                    <Link
                      href={`/admin/students/${s.id}`}
                      className="text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      {userMap.get(s.userId) ?? s.userId}
                    </Link>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400 dark:text-slate-500">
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