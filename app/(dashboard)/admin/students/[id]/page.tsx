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
          className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          ← Back to students
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          {user?.email ?? 'Student'}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {cls ? `Class: ${cls.name}` : 'No class assigned'}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">Average score</p>
          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-slate-100">
            {averageScore ?? '—'}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">Attendance rate</p>
          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-slate-100">
            {attendanceRate !== null ? `${attendanceRate}%` : '—'}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">Grades recorded</p>
          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-slate-100">
            {grades.length}
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <div className="px-4 pt-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Grades
          </h2>
        </div>

        {grades.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">No grades yet.</p>
        ) : (
          <table className="mt-2 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="px-4 py-3 font-medium">Subject</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {grades.map((g) => (
                <tr
                  key={g.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50"
                >
                  <td className="px-4 py-3 text-slate-800 dark:text-slate-200">{g.subject}</td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{g.score}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {new Date(g.examDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <div className="px-4 pt-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Attendance
          </h2>
        </div>

        {attendance.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">No attendance yet.</p>
        ) : (
          <table className="mt-2 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((a) => (
                <tr
                  key={a.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50"
                >
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {new Date(a.date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        a.status === 'PRESENT'
                          ? 'rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : a.status === 'ABSENT'
                          ? 'rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : 'rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 dark:bg-amber-950 dark:text-amber-300'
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