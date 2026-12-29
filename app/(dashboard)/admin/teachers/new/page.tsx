import { requireRole } from '@/lib/dal';
import { TeacherForm } from './teacher-form';

export default async function NewTeacherPage() {
  await requireRole(['ADMIN']);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add teacher</h1>
      <TeacherForm />
    </div>
  );
}