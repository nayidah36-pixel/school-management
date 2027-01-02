import { requireRole } from '@/lib/dal';
import { TeacherForm } from './teacher-form';
import Link from 'next/link';

export default async function NewTeacherPage() {
  await requireRole(['ADMIN']);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/teachers"
          className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          ← Back to teachers
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Add teacher
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Create a teacher account. They can sign in and record attendance and grades.
        </p>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <TeacherForm />
      </div>
    </div>
  );
}