import { requireRole } from '@/lib/dal';
import { db } from '@/lib/db';

export default async function ParentDashboard() {
  const session = await requireRole(['PARENT']);

  const parent = await db.orm.Parent.where({ userId: session.userId }).first();

  if (!parent) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Parent Dashboard</h1>
        <p className="mt-2 text-gray-600">Signed in as {session.email}</p>
        <p className="mt-4 text-gray-500">No parent record linked to this account.</p>
      </div>
    );
  }

  const links = await db.orm.ParentStudent.where({ parentId: parent.id }).all();
  const childIds = links.map((l) => l.studentId);

  return (
    <div>
      <h1 className="text-2xl font-bold">Parent Dashboard</h1>
      <p className="mt-2 text-gray-600">Signed in as {session.email}</p>

      {childIds.length === 0 ? (
        <p className="mt-4 text-gray-500">No children linked to this account yet.</p>
      ) : (
        <div className="mt-6 space-y-8">
          {await Promise.all(
            childIds.map(async (studentId) => {
              const student = await db.orm.Student.where({ id: studentId }).first();
              const user = student
                ? await db.orm.User.where({ id: student.userId }).first()
                : null;
              const grades = await db.orm.Grade.where({ studentId }).all();
              const attendance = await db.orm.Attendance.where({ studentId }).all();

              return (
                <div key={studentId} className="border rounded p-4">
                  <h2 className="text-lg font-semibold">
                    {user?.email ?? studentId}
                  </h2>

                  <h3 className="font-semibold mt-4 mb-2 text-sm">Grades</h3>
                  {grades.length === 0 ? (
                    <p className="text-gray-500 text-sm">No grades yet.</p>
                  ) : (
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="border-b text-left">
                          <th className="py-2">Subject</th>
                          <th className="py-2">Score</th>
                          <th className="py-2">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {grades.map((g) => (
                          <tr key={g.id} className="border-b">
                            <td className="py-2">{g.subject}</td>
                            <td className="py-2">{g.score}</td>
                            <td className="py-2">
                              {new Date(g.examDate).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  <h3 className="font-semibold mt-4 mb-2 text-sm">Attendance</h3>
                  {attendance.length === 0 ? (
                    <p className="text-gray-500 text-sm">No attendance yet.</p>
                  ) : (
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="border-b text-left">
                          <th className="py-2">Date</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {attendance.map((a) => (
                          <tr key={a.id} className="border-b">
                            <td className="py-2">
                              {new Date(a.date).toLocaleDateString()}
                            </td>
                            <td className="py-2">{a.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}