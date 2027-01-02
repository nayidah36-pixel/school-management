'use server';

import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function createParentAction(
  prevState: { error?: string } | null,
  formData: FormData
) {
  await requireRole(['ADMIN']);

  const email = String(formData.get('email') ?? '').trim();
  const studentId = String(formData.get('studentId') ?? '').trim();

  if (!email) return { error: 'Email is required' };

  const existing = await db.orm.User.where({ email }).first();
  if (existing) return { error: 'A user with that email already exists' };

  const user = await db.orm.User.create({
    email,
    role: 'PARENT',
  });

  const parent = await db.orm.Parent.create({
    userId: user.id,
  });

  if (studentId) {
    await db.orm.ParentStudent.create({
      parentId: parent.id,
      studentId,
    });
  }

  redirect('/admin/parents');
}