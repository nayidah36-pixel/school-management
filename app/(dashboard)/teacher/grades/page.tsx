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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Grades</h1>
        <p className="mt-1 text-sm text-slate-600">
          Record a grade for a student and review recent entries.
        </p>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <GradeForm students={studentOptions} />
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
        <div className="px-4 pt-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent grades
          </h2>
        </div>

        {grades.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No grades yet.</p>
        ) : (
          <table className="mt-2 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Subject</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {grades.map((g) => (
                <tr
                  key={g.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                >
                  <td className="px-4 py-3 text-slate-800">
                    {studentLabel.get(g.studentId) ?? g.studentId}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{g.subject}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">
                    {g.score}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {new Date(g.examDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}