import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';
import { StudentsTable } from './students-table';

export default async function StudentsPage() {
  await requireRole(['ADMIN']);

  const students = await db.orm.Student.all();
  const users = await db.orm.User.all();
  const classes = await db.orm.Class.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));
  const classMap = new Map(classes.map((c) => [c.id, c.name]));

  const rows = students.map((s) => ({
    id: s.id,
    label: userMap.get(s.userId) ?? s.userId,
    className: s.classId ? (classMap.get(s.classId) ?? s.classId) : '—',
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Students</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {students.length} student{students.length === 1 ? '' : 's'} enrolled
          </p>
        </div>
        <Link
          href="/admin/students/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 dark:bg-indigo-500 dark:hover-bg-indigo-400"
        >
          Add student
        </Link>
      </div>

      <StudentsTable students={rows} />
      </div>
  );
}

    