import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { EditTeacherForm } from './edit-form';

export default async function EditTeacherPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(['ADMIN']);

  const { id } = await params;
  const teacher = await db.orm.Teacher.where({ id }).first();
  if (!teacher) notFound();

  const users = await db.orm.User.all();
  const user = users.find((u) => u.id === teacher.userId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Edit teacher
        </h1>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <EditTeacherForm id={teacher.id} email={user?.email ?? ''} />
      </div>
    </div>
  );
}