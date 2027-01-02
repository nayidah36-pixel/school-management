'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function deleteClassAction(formData: FormData) {
  await requireRole(['ADMIN']);

  const id = String(formData.get('id') ?? '').trim();
  if (!id) return;

  // unassign students (Student.classId is nullable)
  const students = await db.orm.Student.where({ classId: id }).all();
  for (const s of students) {
    await db.orm.Student.where({ id: s.id }).updateFirst({ classId: null });
  }

  // remove teacher links
  const links = await db.orm.ClassTeacher.where({ classId: id }).all();
  for (const l of links) {
    await db.orm.ClassTeacher.where({
      classId: l.classId,
      teacherId: l.teacherId,
    }).deleteFirst();
  }

  await db.orm.Class.where({ id }).deleteFirst();

  revalidatePath('/admin/classes');
}

export async function updateClassAction(
  prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string }> {
  await requireRole(['ADMIN']);

  const id = String(formData.get('id') ?? '').trim();
  const name = String(formData.get('name') ?? '').trim();

  if (!id) return { error: 'Missing class id' };
  if (!name) return { error: 'Class name is required' };

  await db.orm.Class.where({ id }).updateFirst({ name });

  revalidatePath('/admin/classes');
  redirect('/admin/classes');
}