'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function recordAttendanceAction(
  prevState: { error?: string; success?: string } | null,
  formData: FormData
): Promise<{ error?: string; success?: string }> {
  await requireRole(['TEACHER']);

  const studentId = String(formData.get('studentId') ?? '').trim();
  const status = String(formData.get('status') ?? '').trim();

  if (!studentId) return { error: 'Select a student' };
  if (!status) return { error: 'Select a status' };

  await db.orm.Attendance.create({
    studentId,
    date: new Date(),
    status: status as 'PRESENT' | 'ABSENT' | 'LATE',
  });

  revalidatePath('/teacher/attendance');
  revalidatePath('/teacher');
  return { success: 'Attendance recorded' };
}

export async function deleteAttendanceAction(formData: FormData) {
  await requireRole(['TEACHER']);

  const id = String(formData.get('id') ?? '').trim();
  if (!id) return;

  await db.orm.Attendance.delete({ id });

  revalidatePath('/teacher/attendance');
  revalidatePath('/teacher');
}

export async function updateAttendanceAction(
  prevState: { error?: string; success?: string } | null,
  formData: FormData
): Promise<{ error?: string; success?: string }> {
  await requireRole(['TEACHER']);

  const id = String(formData.get('id') ?? '').trim();
  const status = String(formData.get('status') ?? '').trim();

  if (!id) return { error: 'Missing record id' };
  if (!status) return { error: 'Select a status' };

  await db.orm.Attendance.update({
    where: { id },
    data: { status: status as 'PRESENT' | 'ABSENT' | 'LATE' },
  });

  revalidatePath('/teacher/attendance');
  revalidatePath('/teacher');
  redirect('/teacher/attendance');
}