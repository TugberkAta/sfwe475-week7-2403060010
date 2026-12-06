# Answers

| # | Do this | You should see | Before | After fixes |
|---|---------|----------------|--------|-------------|
| 1 | Open http://localhost:3000/tasks with the Console open | The list of tasks, and no red errors in the Console | Fail: build error in `TaskCard.tsx`, the list does not render | List renders (Console: to confirm) |
| 2 | Type Buy milk in the title field and press Add task | Buy milk appears in the list straight away | Fail: Buy milk only appears as plain text under the form, not as a card in the task list | Pass |
| 3 | Press F5 to refresh | Buy milk is still in the list | Fail: Buy milk disappears, it was never saved to the store | Pass |
| 4 | Leave the title empty and press Add task | A clear message appears next to the title field | Fail: nothing happens, no message appears | Pass |
| 5 | Click a task title in the list | A detail page with the task name and a Back link | Fail: 404 page for every task | Detail page loads (browser: to confirm) |
| 6 | Reload /tasks. Using only the keyboard: Tab to the title field, type a task, press Enter | The task is added, and every field and button showed a visible focus outline | Pass (first run after the fixes for tests 1 to 5) | Pass, no change needed |

## Test 1: the task list does not load

- **Symptom:** `/tasks` shows a build error instead of the list. The Console says: "You're importing a component that needs useState. It only works in a Client Component but none of its parents are marked with "use client"".
- **Boundary:** server to client.
- **Cause:** `components/TaskCard.tsx` uses `useState` and `onClick`, which only work in a Client Component. The file had no `'use client'` directive, and it is imported by `app/tasks/page.tsx`, which is a Server Component, so Next.js treated it as a Server Component too.
- **Fix:** added `'use client';` as the first line of `components/TaskCard.tsx`. The page itself stays a Server Component, so it can still read the store directly.

## Test 4: no message for an empty title

- **Symptom:** pressing Add task with an empty title does nothing. No message appears.
- **Boundary:** server to client (the validation result never reached the screen).
- **Cause:** the original form stopped silently with `if (!title) return;`, so `createTask` never ran. The form also had no element to show the errors that `createTask` returns.
- **Fix:** the form submits to `createTask` and reads the result with `useFormState`. `components/NewTaskForm.tsx` now shows `state.errors` under each field. Each message is linked to its field with `aria-describedby` and announced with `aria-live`.

## Test 5: task links open a 404 page

- **Symptom:** clicking any task title opens a 404 page.
- **Boundary:** browser to server (the id in the URL to the store lookup).
- **Cause:** `app/tasks/[id]/page.tsx` typed `params.id` as a number, but URL parameters are always strings. `store.get` compares ids with `===`, so `1 === '1'` is false, no task is found, and `notFound()` runs. The wrong type also hid the mistake from the typecheck.
- **Fix:** typed `params.id` as a string and converted it with `Number(params.id)` before the lookup.
