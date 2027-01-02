import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';
import Link from 'next/link';

export default async function TeacherDashboard() {
  const session = await requireRole(['TEACHER']);

  const teacher = await db.orm.Teacher.where({ userId: session.userId }).first();

  const students = await db.orm.Student.all();
  const attendance = await db.orm.Attendance.all();
  const grades = await db.orm.Grade.all();
  const users = await db.orm.User.all();

  const userMap = new Map(users.map((u) => [u.id, u.email]));

  // Today's attendance
  const today = new Date();
  const isToday = (d: Date) =>
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate();

  const todayAttendance = attendance.filter((a) => isToday(new Date(a.date)));
  const presentToday = todayAttendance.filter((a) => a.status === 'PRESENT').length;
  const absentToday = todayAttendance.filter((a) => a.status === 'ABSENT').length;
  const lateToday = todayAttendance.filter((a) => a.status === 'LATE').length;

  const recentAttendance = attendance.slice(-5).reverse();
  const recentGrades = grades.slice(-5).reverse();

  const stats = [
    { label: 'Students', value: students.length, hint: 'in your school' },
    { label: 'Attendance recorded', value: attendance.length, hint: 'all time' },
    { label: 'Grades recorded', value: grades.length, hint: 'all time' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Teacher Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">
          Signed in as{' '}
          <span className="font-medium text-slate-800">{session.email}</span>
          {teacher && <span className="text-slate-400"> · ID {teacher.id}</span>}
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
          >
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">{s.value}</p>
            <p className="mt-1 text-xs text-slate-400">{s.hint}</p>
          </div>
        ))}
      </div>

      {/* Today's attendance summary */}
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Today's attendance
          </h2>
          <Link
            href="/teacher/attendance"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            Record attendance
          </Link>
        </div>

        {todayAttendance.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">
            No attendance recorded today yet.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-2xl font-bold text-emerald-700">{presentToday}</p>
              <p className="text-xs text-slate-600">Present</p>
            </div>
            <div className="rounded-xl bg-rose-50 p-4">
              <p className="text-2xl font-bold text-rose-700">{absentToday}</p>
              <p className="text-xs text-slate-600">Absent</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-4">
              <p className="text-2xl font-bold text-amber-700">{lateToday}</p>
              <p className="text-xs text-slate-600">Late</p>
            </div>
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold text-slate-900">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/teacher/attendance"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Record attendance
          </Link>
          <Link
            href="/teacher/grades"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Record grade
          </Link>
        </div>
      </div>

      {/* Recent activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent attendance */}
        <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between px-4 pt-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent attendance
            </h2>
            <Link
              href="/teacher/attendance"
              className="text-sm font-medium text-indigo-600 hover:underline"
            >
              View all
            </Link>
          </div>

          {recentAttendance.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">
              No attendance recorded yet.
            </p>
          ) : (
            <table className="mt-2 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
                  <th className="px-4 py-3 font-medium">Student</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAttendance.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-slate-800">
                      {userMap.get(
                        students.find((s) => s.id === r.studentId)?.userId ?? ''
                      ) ?? r.studentId}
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
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Recent grades */}
        <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between px-4 pt-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent grades
            </h2>
            <Link
              href="/teacher/grades"
              className="text-sm font-medium text-indigo-600 hover:underline"
            >
              View all
            </Link>
          </div>

          {recentGrades.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">
              No grades recorded yet.
            </p>
          ) : (
            <table className="mt-2 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
                  <th className="px-4 py-3 font-medium">Student</th>
                  <th className="px-4 py-3 font-medium">Subject</th>
                  <th className="px-4 py-3 font-medium">Score</th>
                </tr>
              </thead>
              <tbody>
                {recentGrades.map((g) => (
                  <tr
                    key={g.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-slate-800">
                      {userMap.get(
                        students.find((s) => s.id === g.studentId)?.userId ?? ''
                      ) ?? g.studentId}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{g.subject}</td>
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {g.score}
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