'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function recordAttendanceAction(
  prevState: { error?: string; success?: string } | null,
  formData: FormData
) {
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
  return { success: 'Attendance recorded' };
}
