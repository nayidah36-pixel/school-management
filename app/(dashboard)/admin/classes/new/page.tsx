import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { ClassForm } from './class-form';
import Link from 'next/link';

export default async function NewClassPage() {
  await requireRole(['ADMIN']);

  const teachers = await db.orm.Teacher.all();
  const users = await db.orm.User.all();
  const userMap = new Map(users.map((u) => [u.id, u.email]));

  const teacherOptions = teachers.map((t) => ({
    id: t.id,
    label: userMap.get(t.userId) ?? t.id,
  }));

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/classes"
          className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          ← Back to classes
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Add class
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Give the class a name and optionally assign a teacher.
        </p>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <ClassForm teachers={teacherOptions} />
      </div>
    </div>
  );
}