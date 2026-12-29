'use server';

import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { encrypt } from '@/lib/session';

export async function loginAction(prevState: { error?: string } | null, formData: FormData) {
  const email = String(formData.get('email') ?? '').trim();
  if (!email) return { error: 'Email is required' };

  const user = await db.orm.User.where({ email }).first();
  if (!user) return { error: 'No account found with that email' };

  const token = await encrypt({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  const cookieStore = await cookies();
  cookieStore.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return { success: true, role: user.role };
}