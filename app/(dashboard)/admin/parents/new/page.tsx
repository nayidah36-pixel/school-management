import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { ParentForm } from './parent-form';
import Link from 'next/link';

export default async function NewParentPage() {
  await requireRole(['ADMIN']);

  const students = await db.orm.Student.all();
  const users = await db.orm.User.all();
  const userMap = new Map(users.map((u) => [u.id, u.email]));

  const studentOptions = students.map((s) => ({
    id: s.id,
    label: userMap.get(s.userId) ?? s.id,
  }));

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/parents"
          className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          ← Back to parents
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Add parent
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Create a parent account and link them to a child.
        </p>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <ParentForm students={studentOptions} />
      </div>
    </div>
  );
}