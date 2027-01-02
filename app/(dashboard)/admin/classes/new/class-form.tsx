'use client';

import { useActionState } from 'react';
import { createClassAction } from './actions';

export function ClassForm({
  teachers,
}: {
  teachers: Array<{ id: string; label: string }>;
}) {
  const [state, formAction, isPending] = useActionState(createClassAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Class name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Grade 5A"
          required
          className="w-full rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-indigo-900"
        />
      </div>

      <div>
        <label
          htmlFor="teacherId"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Teacher
        </label>
        <select
          id="teacherId"
          name="teacherId"
          className="w-full rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-900"
        >
          <option value="">No teacher assigned</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
      >
        {isPending ? 'Creating...' : 'Create class'}
      </button>

      {state?.error && (
        <p className="rounded-lg bg-rose-50 px-4 py-2.5 text-sm text-rose-700 dark:bg-rose-950 dark:text-rose-300">
          {state.error}
        </p>
      )}
    </form>
  );
}