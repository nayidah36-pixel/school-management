'use client';

import { useState } from 'react';
import Link from 'next/link';
import { deleteStudentAction } from './actions';

type StudentRow = {
  id: string;
  label: string;
  className: string;
};

export function StudentsTable({ students }: { students: StudentRow[] }) {
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState('');

  const classNames = Array.from(
    new Set(students.map((s) => s.className).filter((c) => c && c !== '—'))
  ).sort();

  const filtered = students.filter((s) => {
    const matchesQuery =
      query.trim() === '' ||
      s.label.toLowerCase().includes(query.trim().toLowerCase());
    const matchesClass = classFilter === '' || s.className === classFilter;
    return matchesQuery && matchesClass;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by email…"
          className="w-full max-w-xs rounded-lg border-2 border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-indigo-900"
        />
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="rounded-lg border-2 border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-900"
        >
          <option value="">All classes</option>
          {classNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        {students.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            No students yet. Add the first student to get started.
          </p>
        ) : filtered.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            No students match your search.
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-700 dark:text-slate-400">
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Class</th>
                <th className="px-4 py-3 font-medium">ID</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50"
                >
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                    <Link
                      href={`/admin/students/${s.id}`}
                      className="text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      {s.label}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {s.className === '—' ? (
                      <span className="text-slate-400 dark:text-slate-500">
                        Unassigned
                      </span>
                    ) : (
                      s.className
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400 dark:text-slate-500">
                    {s.id}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/students/${s.id}/edit`}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        Edit
                      </Link>
                      <form action={deleteStudentAction}>
                        <input type="hidden" name="id" value={s.id} />
                        <button
                          type="submit"
                          className="rounded-md border border-rose-200 px-2.5 py-1 text-xs text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}