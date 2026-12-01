'use client';

import { useEffect, useRef } from 'react';
import { useFormState } from 'react-dom';
import { createTask, type FormState } from '@/app/tasks/actions';

const initialState: FormState = { ok: false, errors: {} };

export function NewTaskForm() {
  const [state, formAction] = useFormState(createTask, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the fields after each successful save.
  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction}>
      <label htmlFor="title">Task title</label>
      <input id="title" name="title" />
      <label htmlFor="note">Note (optional)</label>
      <input id="note" name="note" />
      <button>Add task</button>
    </form>
  );
}
