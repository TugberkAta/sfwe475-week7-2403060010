'use client';

import { useFormState } from 'react-dom';
import { createTask, type FormState } from '@/app/tasks/actions';

const initialState: FormState = { ok: false, errors: {} };

export function NewTaskForm() {
  const [, formAction] = useFormState(createTask, initialState);

  return (
    <form action={formAction}>
      <label htmlFor="title">Task title</label>
      <input id="title" name="title" />
      <label htmlFor="note">Note (optional)</label>
      <input id="note" name="note" />
      <button>Add task</button>
    </form>
  );
}
