import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(['ADMIN']);

  const { id } = await params;

  const student = await db.orm.Student.where({ id }).first();
  if (!student) notFound();

  const user = await db.orm.User.where({ id: student.userId }).first();
  const cls = student.classId
    ? await db.orm.Class.where({ id: student.classId }).first()
    : null;
  const grades = await db.orm.Grade.where({ studentId: student.id }).all();
  const attendance = await db.orm.Attendance.where({ studentId: student.id }).all();

  const averageScore =
    grades.length > 0
      ? (grades.reduce((sum, g) => sum + g.score, 0) / grades.length).toFixed(1)
      : null;

  const presentCount = attendance.filter((a) => a.status === 'PRESENT').length;
  const attendanceRate =
    attendance.length > 0
      ? Math.round((presentCount / attendance.length) * 100)
      : null;

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin/students"
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          ← Back to students
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          {user?.email ?? 'Student'}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {cls ? `Class: ${cls.name}` : 'No class assigned'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Average score</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {averageScore ?? '—'}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Attendance rate</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {attendanceRate !== null ? `${attendanceRate}%` : '—'}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Grades recorded</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{grades.length}</p>
        </div>
      </div>

      {/* Grades */}
      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
        <div className="px-4 pt-4">
          <h2 className="text-lg font-semibold text-slate-900">Grades</h2>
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
          <h2 className="text-lg font-semibold text-slate-900">Attendance</h2>
        </div>

        {attendance.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No attendance yet.</p>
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
  );
}