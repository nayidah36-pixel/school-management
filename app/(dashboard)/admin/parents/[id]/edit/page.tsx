import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { EditParentForm } from './edit-form';

export default async function EditParentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(['ADMIN']);

  const { id } = await params;

  const parent = await db.orm.Parent.where({ id }).first();
  if (!parent) notFound();

  const users = await db.orm.User.all();
  const userMap = new Map(users.map((u) => [u.id, u.email]));
  const email = userMap.get(parent.userId) ?? '';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Edit parent
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Update the parent&apos;s email.
        </p>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <EditParentForm id={parent.id} email={email} />
      </div>
    </div>
  );
}