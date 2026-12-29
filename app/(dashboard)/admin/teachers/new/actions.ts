'use server';

import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function createTeacherAction(
  prevState: { error?: string } | null,
  formData: FormData
) {
  await requireRole(['ADMIN']);

  const email = String(formData.get('email') ?? '').trim();
  if (!email) return { error: 'Email is required' };

  const existing = await db.orm.User.where({ email }).first();
  if (existing) return { error: 'A user with that email already exists' };

  const user = await db.orm.User.create({
    email,
    role: 'TEACHER',
  });

  await db.orm.Teacher.create({
    userId: user.id,
  });

  redirect('/admin/teachers');
}