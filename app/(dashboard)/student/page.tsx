import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';

export default async function StudentDashboard() {
  const session = await requireRole(['STUDENT']);

  const student = await db.orm.Student.where({ userId: session.userId }).first();

  if (!student) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Student Dashboard</h1>
        <p className="text-sm text-slate-600">Signed in as {session.email}</p>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">
            No student record linked to this account.
          </p>
        </div>
      </div>
    );
  }

  const grades = await db.orm.Grade.where({ studentId: student.id }).all();
  const attendance = await db.orm.Attendance.where({ studentId: student.id }).all();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Student Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">
          Signed in as{' '}
          <span className="font-medium text-slate-800">{session.email}</span>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Grades */}
        <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
          <div className="px-4 pt-4">
            <h2 className="text-lg font-semibold text-slate-900">My grades</h2>
          </div>

          {grades.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">No grades yet.</p>
          ) : (
            <table className="mt-2 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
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
                    <td className="px-4 py-3 text-slate-800">{g.subject}</td>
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

        {/* Attendance */}
        <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
          <div className="px-4 pt-4">
            <h2 className="text-lg font-semibold text-slate-900">
              My attendance
            </h2>
          </div>

          {attendance.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">
              No attendance records yet.
            </p>
          ) : (
            <table className="mt-2 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-slate-600">
                      {new Date(a.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          a.status === 'PRESENT'
                            ? 'rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700'
                            : a.status === 'ABSENT'
                            ? 'rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700'
                            : 'rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700'
                        }
                      >
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}