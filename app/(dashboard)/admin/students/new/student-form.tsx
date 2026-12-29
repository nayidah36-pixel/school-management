'use client';

import { useActionState } from 'react';
import { createStudentAction } from './actions';

export function StudentForm({
  classes,
}: {
  classes: Array<{ id: string; name: string }>;
}) {
  const [state, formAction, isPending] = useActionState(createStudentAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-sm">
      <input
        name="email"
        type="email"
        placeholder="student@school.test"
        required
        className="border rounded px-3 py-2"
      />
      <select name="classId" className="border rounded px-3 py-2">
        <option value="">No class assigned</option>
        {classes.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={isPending}
        className="bg-black text-white rounded px-3 py-2 disabled:opacity-50"
      >
        {isPending ? 'Creating...' : 'Create student'}
      </button>
      {state?.error && <p className="text-red-600">{state.error}</p>}
    </form>
  );
}