'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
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
  revalidatePath('/teacher');
  return { success: 'Grade recorded' };
}

export async function deleteGradeAction(formData: FormData) {
  await requireRole(['TEACHER']);

  const id = String(formData.get('id') ?? '').trim();
  if (!id) return;

  await db.orm.Grade.where({ id }).deleteFirst();

  revalidatePath('/teacher/grades');
  revalidatePath('/teacher');
}

export async function updateGradeAction(
  prevState: { error?: string; success?: string } | null,
  formData: FormData
): Promise<{ error?: string; success?: string }> {
  await requireRole(['TEACHER']);

  const id = String(formData.get('id') ?? '').trim();
  const subject = String(formData.get('subject') ?? '').trim();
  const scoreRaw = String(formData.get('score') ?? '').trim();

  if (!id) return { error: 'Missing record id' };
  if (!subject) return { error: 'Subject is required' };

  const score = Number(scoreRaw);
  if (Number.isNaN(score) || score < 0 || score > 100) {
    return { error: 'Score must be a number between 0 and 100' };
  }

  await db.orm.Grade.where({ id }).updateFirst({ subject, score });

  revalidatePath('/teacher/grades');
  revalidatePath('/teacher');
  redirect('/teacher/grades');
}