import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { EditStudentForm } from './edit-form';

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(['ADMIN']);

  const { id } = await params;
  const student = await db.orm.Student.where({ id }).first();
  if (!student) notFound();

  const classes = await db.orm.Class.all();
  const users = await db.orm.User.all();
  const user = users.find((u) => u.id === student.userId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Edit student
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {user?.email}
        </p>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <EditStudentForm
          id={student.id}
          classId={student.classId ?? ''}
          classes={classes}
        />
      </div>
    </div>
  );
}