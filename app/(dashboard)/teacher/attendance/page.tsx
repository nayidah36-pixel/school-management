import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import { AttendanceForm } from './attendance-form';

export default async function AttendancePage() {
  await requireRole(['TEACHER']);

  const students = await db.orm.Student.all();
  const users = await db.orm.User.all();
  const records = await db.orm.Attendance.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));

  const studentOptions = students.map((s) => ({
    id: s.id,
    label: userMap.get(s.userId) ?? s.id,
  }));

  const studentLabel = new Map(studentOptions.map((s) => [s.id, s.label]));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Attendance</h1>
      <AttendanceForm students={studentOptions} />

      <h2 className="text-lg font-semibold mt-8 mb-2">Recent records</h2>
      {records.length === 0 ? (
        <p className="text-gray-500">No attendance yet.</p>
      ) : (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2">Student</th>
              <th className="py-2">Date</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="py-2">{studentLabel.get(r.studentId) ?? r.studentId}</td>
                <td className="py-2">{new Date(r.date).toLocaleDateString()}</td>
                <td className="py-2">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}