'use client';

import { useActionState } from 'react';
import { recordAttendanceAction } from './actions';

export function AttendanceForm({
  students,
}: {
  students: Array<{ id: string; label: string }>;
}) {
  const [state, formAction, isPending] = useActionState(recordAttendanceAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-sm">
      <select name="studentId" required className="border rounded px-3 py-2">
        <option value="">Select student</option>
        {students.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
      <select name="status" required className="border rounded px-3 py-2">
        <option value="PRESENT">Present</option>
        <option value="ABSENT">Absent</option>
        <option value="LATE">Late</option>
      </select>
      <button
        type="submit"
        disabled={isPending}
        className="bg-black text-white rounded px-3 py-2 disabled:opacity-50"
      >
        {isPending ? 'Saving...' : 'Record attendance'}
      </button>
      {state?.error && <p className="text-red-600">{state.error}</p>}
      {state?.success && <p className="text-green-600">{state.success}</p>}
    </form>
  );
}