'use server';

import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function createStudentAction(
  prevState: { error?: string } | null,
  formData: FormData
) {
  await requireRole(['ADMIN']);

  const email = String(formData.get('email') ?? '').trim();
  if (!email) return { error: 'Email is required' };

  const existing = await db.orm.User.where({ email }).first();
  if (existing) return { error: 'A user with that email already exists' };

  const classIdRaw = String(formData.get('classId') ?? '').trim();
  const classId = classIdRaw || null;

  const user = await db.orm.User.create({
    email,
    role: 'STUDENT',
  });

  await db.orm.Student.create({
    userId: user.id,
    classId,
  });

  redirect('/admin/students');
}