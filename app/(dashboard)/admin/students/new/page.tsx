import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { StudentForm } from './student-form';
import Link from 'next/link';

export default async function NewStudentPage() {
  await requireRole(['ADMIN']);

  const classes = await db.orm.Class.all();

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/students"
          className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          ← Back to students
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Add student
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Create a student account and optionally assign a class.
        </p>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <StudentForm classes={classes} />
      </div>
    </div>
  );
}