## Recurring tasks design (Daily / Weekly / Monthly / Custom)

Owner: JKyle  
Date: 2026-05-04  
Scope: Replace the current simple recurrence string with a flexible recurrence rule that supports daily, weekly (chosen weekdays + every N weeks), monthly (day-of-month + every N months), and custom (every N days).

### Goals
- Users can set repeat rules like:
  - Every day
  - Every other day (every 2 days)
  - Every Friday (weekly on Fri)
  - Mon/Wed/Fri
  - Every other Friday (weekly on Fri, intervalWeeks=2)
  - Every 26th of the month
- Completing a repeating task should generate the **next** occurrence automatically.
- Avoid duplicates when generating next occurrences.

### Non-goals (for this iteration)
- Generating an entire calendar worth of future instances (“whole week/month prefill”).
- Complex monthly rules like “2nd Friday”.
- Timezone-perfect “date math” for all locales; use a consistent local-date key approach.

---

## Data model

### Task shape (conceptual)
- `id: string`
- `title: string`
- `completed: boolean`
- `dueDate: string | null` (local date key `"YYYY-MM-DD"`, representing the next scheduled date for this instance)
- `dueTime: string` (e.g. `"07:00"`)
- `repeat: null | RepeatRule`
- `notified: boolean`
- `createdAt: string` (ISO)

### RepeatRule
Store a structured rule (instead of the current `recurrence: 'daily' | 'weekly' | ...'`).

Supported rules:

1) Daily:
- `{ type: 'daily', intervalDays: number }`
  - `intervalDays=1` means “every day”

2) Custom every N days:
- `{ type: 'every_n_days', intervalDays: number }`
  - This is functionally the same as daily with interval, but kept as its own type for UI clarity.

3) Weekly on chosen weekdays:
- `{ type: 'weekly', intervalWeeks: number, weekdays: number[] }`
  - `weekdays`: integers 0–6 (0=Sun … 6=Sat)
  - Example: Mon/Wed/Fri → `[1,3,5]`
  - “Every other Friday” → `intervalWeeks=2`, `weekdays=[5]`

4) Monthly on a day-of-month:
- `{ type: 'monthly', intervalMonths: number, dayOfMonth: number }`
  - Example: “Every 26th” → `dayOfMonth=26`

---

## UI / UX

### Add task / Edit task
Replace the current repeat dropdown with:
- Repeat toggle: Off / On
- If On:
  - Repeat pattern: Daily / Weekly / Monthly / Custom
  - Pattern-specific controls:
    - Daily: “Every _ day(s)” (default 1)
    - Weekly: weekday chips + “Every _ week(s)” (default 1)
    - Monthly: “Day _ of the month” (default = current dueDate day or 1) + “Every _ month(s)” (default 1)
    - Custom: “Every _ day(s)” (default 2)

### Backward compatibility (existing tasks)
Existing tasks may still have `recurrence` in storage. Provide a one-time normalization when loading tasks:
- `recurrence === 'none'` → `repeat = null`
- `recurrence === 'daily'` → `repeat = { type: 'daily', intervalDays: 1 }`
- `recurrence === 'weekly'` → `repeat = { type: 'weekly', intervalWeeks: 1, weekdays: [weekdayOf(dueDate)] }` (if `dueDate` exists; otherwise default to today’s weekday)
- `recurrence === 'monthly'` → `repeat = { type: 'monthly', intervalMonths: 1, dayOfMonth: dayOf(dueDate) }` (if `dueDate` exists; otherwise default to today’s day)

Keep `recurrence` field out of new writes once migration is in place.

---

## Recurrence generation behavior

### Trigger
When the user completes a task (toggle from incomplete → complete):
- If `repeat` is null: no generation
- If `repeat` exists: compute the next `dueDate` and append a new task instance

### “One-next-occurrence” rule
For tasks that repeat on multiple weekdays, completing one occurrence generates **only the next upcoming occurrence** (not a full week of occurrences).

### Duplicate guard
Before adding a generated next task, check if a task already exists with:
- same `title`
- same `dueDate`
- and same repeat signature (or at minimum: same `repeat.type`)

If such a task exists, do not add another.

---

## Date math rules

### Daily / every N days
Given `baseDate` (typically the current task’s `dueDate`, else today):
- Next date = baseDate + `intervalDays`

### Weekly (intervalWeeks + weekdays)
Given `baseDate` (typically current `dueDate`, else today):
- Find the next date strictly after `baseDate` whose weekday is in `weekdays`.
- Only allow dates in weeks that satisfy the interval constraint (every `intervalWeeks` weeks from a chosen anchor).
  - Anchor choice: the week containing the original task’s first scheduled date.

### Monthly (intervalMonths + dayOfMonth)
Given `baseDate`:
- Move forward by `intervalMonths` months (at least 1).
- Set day-of-month to `dayOfMonth`.
- If the target month doesn’t have that day (29–31 edge cases), clamp to the month’s last day.

---

## Notifications (interaction)
When generating a new instance:
- Ensure `notified` is reset to `false` (so notifications can fire for the new occurrence).

---

## Test plan (manual)
- Create weekly task: Mon/Wed/Fri. Complete it on Monday → next should be Wednesday (not Friday and not 3 tasks).
- Create “every other Friday” (weekly, Fri, intervalWeeks=2). Complete it → next should be two Fridays ahead.
- Create monthly “every 31st”. Complete it in a 30-day month → next should clamp to the month’s last day.
- Refresh browser → tasks and repeat rules persist.

