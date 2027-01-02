import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { EditClassForm } from './edit-form';

export default async function EditClassPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(['ADMIN']);

  const { id } = await params;
  const cls = await db.orm.Class.where({ id }).first();
  if (!cls) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Edit class
        </h1>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <EditClassForm id={cls.id} name={cls.name} />
      </div>
    </div>
  );
}