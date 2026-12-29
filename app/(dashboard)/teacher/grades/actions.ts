'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/dal';

export async function recordGradeAction(
  prevState: { error?: string; success?: string } | null,
  formData: FormData
): Promise<{ error?: string; success?: string }> {
  await requireRole(['TEACHER']);

  const studentId = String(formData.get('studentId') ?? '').trim();
  const subject = String(formData.get('subject') ?? '').trim();
  const scoreRaw = String(formData.get('score') ?? '').trim();

  if (!studentId) return { error: 'Select a student' };
  if (!subject) return { error: 'Subject is required' };

  const score = Number(scoreRaw);
  if (Number.isNaN(score) || score < 0 || score > 100) {
    return { error: 'Score must be a number between 0 and 100' };
  }

  await db.orm.Grade.create({
    studentId,
    subject,
    score,
    examDate: new Date(),
  });

  revalidatePath('/teacher/grades');
  return { success: 'Grade recorded' };
}