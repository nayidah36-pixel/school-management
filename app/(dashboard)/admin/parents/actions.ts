'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function deleteParentAction(formData: FormData) {
  await requireRole(['ADMIN']);

  const id = String(formData.get('id') ?? '').trim();
  if (!id) return;

  // remove all ParentStudent links for this parent first
  const links = await db.orm.ParentStudent.where({ parentId: id }).all();
  for (const l of links) {
    await db.orm.ParentStudent.where({
      parentId: l.parentId,
      studentId: l.studentId,
    }).deleteFirst();
  }

  await db.orm.Parent.where({ id }).deleteFirst();

  revalidatePath('/admin/parents');
}

export async function updateParentAction(
  prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string }> {
  await requireRole(['ADMIN']);

  const id = String(formData.get('id') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();

  if (!id) return { error: 'Missing parent id' };
  if (!email) return { error: 'Email is required' };

  const parent = await db.orm.Parent.where({ id }).first();
  if (!parent) return { error: 'Parent not found' };

  const existing = await db.orm.User.where({ email }).first();
  if (existing && existing.id !== parent.userId) {
    return { error: 'Another user already has that email' };
  }

  await db.orm.User.where({ id: parent.userId }).updateFirst({ email });

  revalidatePath('/admin/parents');
  redirect('/admin/parents');
}