import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';

export default async function ParentDashboard() {
  const session = await requireRole(['PARENT']);

  const parent = await db.orm.Parent.where({ userId: session.userId }).first();

  if (!parent) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Parent Dashboard
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Signed in as {session.email}
        </p>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No parent record linked to this account.
          </p>
        </div>
      </div>
    );
  }

  const links = await db.orm.ParentStudent.where({ parentId: parent.id }).all();
  const childIds = links.map((l) => l.studentId);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Parent Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Signed in as{' '}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            {session.email}
          </span>
        </p>
      </div>

      {childIds.length === 0 ? (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No children linked to this account yet.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {await Promise.all(
            childIds.map(async (studentId) => {
              const student = await db.orm.Student.where({ id: studentId }).first();
              const user = student
                ? await db.orm.User.where({ id: student.userId }).first()
                : null;
              const grades = await db.orm.Grade.where({ studentId }).all();
              const attendance = await db.orm.Attendance.where({ studentId }).all();

              return (
                <div key={studentId} className="space-y-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {user?.email ?? studentId}
                    </h2>
                  </div>

                  <div className="grid gap-6 lg:grid-cols-2">
                    {/* Grades */}
                    <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                      <div className="px-4 pt-4">
                        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          Grades
                        </h3>
                      </div>

                      {grades.length === 0 ? (
                        <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
                          No grades yet.
                        </p>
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
                                <td className="px-4 py-3 text-slate-800 dark:text-slate-200">
                                  {g.subject}
                                </td>
                                <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                                  {g.score}
                                </td>
                                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                                  {new Date(g.examDate).toLocaleDateString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>

                    {/* Attendance */}
                    <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                      <div className="px-4 pt-4">
                        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          Attendance
                        </h3>
                      </div>

                      {attendance.length === 0 ? (
                        <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
                          No attendance yet.
                        </p>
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
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}