'use server';

import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function createClassAction(
  prevState: { error?: string } | null,
  formData: FormData
) {
  await requireRole(['ADMIN']);

  const name = String(formData.get('name') ?? '').trim();
  if (!name) return { error: 'Class name is required' };

  const teacherIdRaw = String(formData.get('teacherId') ?? '').trim();
  const teacherId = teacherIdRaw || null;

  await db.orm.Class.create({
    name,
  });

  redirect('/admin/classes');
}