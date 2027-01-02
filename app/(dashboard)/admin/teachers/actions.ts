'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function deleteTeacherAction(formData: FormData) {
  await requireRole(['ADMIN']);

  const id = String(formData.get('id') ?? '').trim();
  if (!id) return;

  const links = await db.orm.ClassTeacher.where({ teacherId: id }).all();
  for (const l of links) {
    await db.orm.ClassTeacher.where({
      classId: l.classId,
      teacherId: l.teacherId,
    }).deleteFirst();
  }

  await db.orm.Teacher.where({ id }).deleteFirst();

  revalidatePath('/admin/teachers');
}

export async function updateTeacherAction(
  prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string }> {
  await requireRole(['ADMIN']);

  const id = String(formData.get('id') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();

  if (!id) return { error: 'Missing teacher id' };
  if (!email) return { error: 'Email is required' };

  const teacher = await db.orm.Teacher.where({ id }).first();
  if (!teacher) return { error: 'Teacher not found' };

  const existing = await db.orm.User.where({ email }).first();
  if (existing && existing.id !== teacher.userId) {
    return { error: 'Another user already has that email' };
  }

  await db.orm.User.where({ id: teacher.userId }).updateFirst({ email });

  revalidatePath('/admin/teachers');
  redirect('/admin/teachers');
}