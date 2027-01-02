'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function deleteStudentAction(formData: FormData) {
  await requireRole(['ADMIN']);

  const id = String(formData.get('id') ?? '').trim();
  if (!id) return;

  // remove dependent records first
  const grades = await db.orm.Grade.where({ studentId: id }).all();
  for (const g of grades) {
    await db.orm.Grade.where({ id: g.id }).deleteFirst();
  }

  const attendance = await db.orm.Attendance.where({ studentId: id }).all();
  for (const a of attendance) {
    await db.orm.Attendance.where({ id: a.id }).deleteFirst();
  }

  const links = await db.orm.ParentStudent.where({ studentId: id }).all();
  for (const l of links) {
    await db.orm.ParentStudent.where({
      parentId: l.parentId,
      studentId: l.studentId,
    }).deleteFirst();
  }

  await db.orm.Student.where({ id }).deleteFirst();

  revalidatePath('/admin/students');
}

export async function updateStudentAction(
  prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string }> {
  await requireRole(['ADMIN']);

  const id = String(formData.get('id') ?? '').trim();
  const classIdRaw = String(formData.get('classId') ?? '').trim();
  const classId = classIdRaw || null;

  if (!id) return { error: 'Missing student id' };

  await db.orm.Student.where({ id }).updateFirst({ classId });

  revalidatePath('/admin/students');
  redirect('/admin/students');
}