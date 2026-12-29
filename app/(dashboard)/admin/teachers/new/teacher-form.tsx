'use client';

import { useActionState } from 'react';
import { createTeacherAction } from './actions';

export function TeacherForm() {
  const [state, formAction, isPending] = useActionState(createTeacherAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-sm">
      <input
        name="email"
        type="email"
        placeholder="teacher@school.test"
        required
        className="border rounded px-3 py-2"
      />
      <button
        type="submit"
        disabled={isPending}
        className="bg-black text-white rounded px-3 py-2 disabled:opacity-50"
      >
        {isPending ? 'Creating...' : 'Create teacher'}
      </button>
      {state?.error && <p className="text-red-600">{state.error}</p>}
    </form>
  );
}