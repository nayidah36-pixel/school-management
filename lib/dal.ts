import { cache } from 'react';
import { redirect } from 'next/navigation';
import { getSession } from './session';

export const verifySession = cache(async () => {
  const session = await getSession();
  if (!session) redirect('/auth/login');
  return session;
});

export const requireRole = cache(
  async (allowed: Array<'ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT'>) => {
    const session = await verifySession();
    if (!allowed.includes(session.role)) redirect('/auth/login');
    return session;
  }
);