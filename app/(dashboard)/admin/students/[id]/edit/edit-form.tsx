'use client';

import { useActionState } from 'react';
import { updateStudentAction } from '../../actions';

export function EditStudentForm({
  id,
  classId,
  classes,
}: {
  id: string;
  classId: string;
  classes: Array<{ id: string; name: string }>;
}) {
  const [state, formAction, isPending] = useActionState(updateStudentAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="id" value={id} />

      <div>
        <label
          htmlFor="classId"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Class
        </label>
        <select
          id="classId"
          name="classId"
          defaultValue={classId}
          className="w-full rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-900"
        >
          <option value="">No class assigned</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
      >
        {isPending ? 'Saving...' : 'Save changes'}
      </button>

      {state?.error && (
        <p className="rounded-lg bg-rose-50 px-4 py-2.5 text-sm text-rose-700 dark:bg-rose-950 dark:text-rose-300">
          {state.error}
        </p>
      )}
    </form>
  );
}