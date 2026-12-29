import {requireRole} from '@/lib/dal';
import {db} from '@/lib/db';

export default async function StudentDashboard() {
    const session = await requireRole(['STUDENT']);

    const student = await db.orm.Student.where({ userId: session.userId}).first();

    if(!student) {
        return (
            <div>
                <h1 className="text-2xl font-bold">Student Dashboard</h1>
                <p className="mt-2 text-gray-600">Signed in as {session.email}</p>
                <p className="mt-4 text-gray-500">No student record linked to this account.</p>
            </div>
        );
    }

    const grades = await db.orm.Grade.where({ studentId: student.id}).all();
    const attendance = await db.orm.Attendance.where({ studentId: student.id}).all();

    return (
        <div>
            <h1 className="text-2xl font-bold">Student Dashboard</h1>
            <h2 className="text-lg font-semibold mt-8 mb-2">My grades</h2>
            {grades.length === 0 ? (
                <p className="text-gray-500">No grades yet.</p>
            ):(
                <table className="w-full border-collapse text-sm">
                    <thead>
                        <tr className="border-b text-left">
                            <th className="py-2">Subject</th>
                            <th className="py-2">Score</th>
                            <th className="py-2">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {grades.map((g)=> (
                            <tr key={g.id} className="border-b">
                                <td className="py-2">{g.subject}</td>
                                <td className="py-2">{g.score}</td>
                                <td className="py-2">{new Date(g.examDate).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )
            }

            <h2 className="text-lg font-semibold mt-8 mb-2">My attendance</h2>
            {attendance.length === 0 ? (
             <p className="text-gray-500">No attendance records yet.</p>
            ):(
                <table className="w-full border-collapse text-sm">
                    <thead>
                        <tr className="border-b text-left">
                            <th className="py-2">Date</th>
                            <th className="py-2">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendance.map((a)=> (
                            <tr key={a.id} className="border-b">
                                <td className="py-2">{new Date(a.date).toLocaleDateString()}</td>
                                <td className="py-2">{a.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )   
            }
        </div>
    );
}