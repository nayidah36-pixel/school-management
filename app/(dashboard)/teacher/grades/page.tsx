import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { GradeForm } from './grade-form';

export default async function GradesPage() {
  await requireRole(['TEACHER']);

  const students = await db.orm.Student.all();
  const users = await db.orm.User.all();
  const grades = await db.orm.Grade.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));

  const studentOptions = students.map((s) => ({
    id: s.id,
    label: userMap.get(s.userId) ?? s.id,
  }));

  const studentLabel = new Map(studentOptions.map((s) => [s.id, s.label]));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Grades</h1>
      <GradeForm students={studentOptions} />

      <h2 className="text-lg font-semibold mt-8 mb-2">Recent grades</h2>
      {grades.length === 0 ? (
        <p className="text-gray-500">No grades yet.</p>
      ) : (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2">Student</th>
              <th className="py-2">Subject</th>
              <th className="py-2">Score</th>
              <th className="py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => (
              <tr key={g.id} className="border-b">
                <td className="py-2">{studentLabel.get(g.studentId) ?? g.studentId}</td>
                <td className="py-2">{g.subject}</td>
                <td className="py-2">{g.score}</td>
                <td className="py-2">{new Date(g.examDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}