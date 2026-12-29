'use client';

import { useActionState } from 'react';
import { recordGradeAction } from './actions';

export function GradeForm({
  students,
}: {
  students: Array<{ id: string; label: string }>;
}) {
  const [state, formAction, isPending] = useActionState(recordGradeAction, null);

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
      <input
        name="subject"
        type="text"
        placeholder="Mathematics"
        required
        className="border rounded px-3 py-2"
      />
      <input
        name="score"
        type="number"
        min="0"
        max="100"
        step="0.01"
        placeholder="Score (0-100)"
        required
        className="border rounded px-3 py-2"
      />
      <button
        type="submit"
        disabled={isPending}
        className="bg-black text-white rounded px-3 py-2 disabled:opacity-50"
      >
        {isPending ? 'Saving...' : 'Record grade'}
      </button>
      {state?.error && <p className="text-red-600">{state.error}</p>}
      {state?.success && <p className="text-green-600">{state.success}</p>}
    </form>
  );
}
