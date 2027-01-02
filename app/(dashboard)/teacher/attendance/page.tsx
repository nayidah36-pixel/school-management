import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';
import { AttendanceForm } from './attendance-form';
import { deleteAttendanceAction } from './actions';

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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Attendance</h1>
        <p className="mt-1 text-sm text-slate-600">
          Record attendance for a student and review recent entries.
        </p>
      </div>

      <div className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <AttendanceForm students={studentOptions} />
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
        <div className="px-4 pt-4">
          <h2 className="text-lg font-semibold text-slate-900">Recent records</h2>
        </div>

        {records.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No attendance yet.</p>
        ) : (
          <table className="mt-2 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                >
                  <td className="px-4 py-3 text-slate-800">
                    {studentLabel.get(r.studentId) ?? r.studentId}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {new Date(r.date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        r.status === 'PRESENT'
                          ? 'rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700'
                          : r.status === 'ABSENT'
                          ? 'rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700'
                          : 'rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700'
                      }
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/teacher/attendance/${r.id}/edit`}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50"
                      >
                        Edit
                      </Link>
                      <form action={deleteAttendanceAction}>
                        <input type="hidden" name="id" value={r.id} />
                        <button
                          type="submit"
                          className="rounded-md border border-rose-200 px-2.5 py-1 text-xs text-rose-600 hover:bg-rose-50"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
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