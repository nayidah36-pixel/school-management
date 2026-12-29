import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { StudentForm } from './student-form';

export default async function NewStudentPage() {
  await requireRole(['ADMIN']);

  const classes = await db.orm.Class.all();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add student</h1>
      <StudentForm classes={classes} />
    </div>
  );
}