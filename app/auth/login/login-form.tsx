'use client';
import { useActionState, useEffect, useRef} from 'react';
import { loginAction } from './actions';

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const redirected = useRef(false);

  useEffect(() => {
    if (state?.success && state.role && !redirected.current) {
      redirected.current = true;
      window.location.href= `/${state.role.toLowerCase()}`;
    }
  }, [state]);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder=""
          required
          autoComplete="email"
          className="w-full rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:placeholder:text-slate-500 dark:focus:border-indigo-500 dark:focus:ring-indigo-500"
        />
      </div>
      <button
      type="submit"
      disabled={isPending}
      className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
      >
        {isPending ? 'Singing in...' : 'Sign in'}
      </button>

      {state?.error && (
        <p className="rounded-lg bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
          {state.error}
        </p>  
    )}
    </form>
  );
}