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
      <input
        id="title"
        name="title"
        aria-invalid={!!state.errors.title}
        aria-describedby="title-error"
      />
      <p id="title-error" role="status" aria-live="polite" className="error">
        {state.errors.title?.[0]}
      </p>
      <label htmlFor="note">Note (optional)</label>
      <input
        id="note"
        name="note"
        aria-invalid={!!state.errors.note}
        aria-describedby="note-error"
      />
      <p id="note-error" role="status" aria-live="polite" className="error">
        {state.errors.note?.[0]}
      </p>
      <button>Add task</button>
    </form>
  );
}
