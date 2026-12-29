import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';

export default async function TeacherDashboard() {
  const session = await requireRole(['TEACHER']);

  const teacher = await db.orm.Teacher.where({ userId: session.userId }).first();

  return (
    <div>
      <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
      <p className="mt-2 text-gray-600">Signed in as {session.email}</p>
      {teacher && (
        <p className="mt-1 text-sm text-gray-500">Teacher ID: {teacher.id}</p>
      )}
    </div>
  );
}