import { format } from 'date-fns';

export function getLocalTodayKey() {
  return format(new Date(), 'yyyy-MM-dd');
}

export function isOverdue(task, todayKey = getLocalTodayKey()) {
  return Boolean(task?.dueDate) && task.dueDate < todayKey && !task.completed;
}

export function isDueToday(task, todayKey = getLocalTodayKey()) {
  return Boolean(task?.dueDate) && task.dueDate === todayKey;
}

export function matchesFilter(task, filter, todayKey = getLocalTodayKey()) {
  if (filter === 'completed') return task.completed;
  if (filter === 'upcoming') return !task.completed && Boolean(task.dueDate) && task.dueDate > todayKey;
  if (filter === 'today') {
    // "Today" includes overdue + due today + unscheduled tasks (inbox).
    if (task.completed) return false;
    if (!task.dueDate) return true;
    return task.dueDate <= todayKey;
  }
  return true; // all
}

function safeStr(v) {
  return typeof v === 'string' ? v : '';
}

export function compareTasksForList(a, b, todayKey = getLocalTodayKey()) {
  // incomplete first
  if (a.completed !== b.completed) return a.completed ? 1 : -1;

  // overdue first (within incomplete)
  const aOver = isOverdue(a, todayKey);
  const bOver = isOverdue(b, todayKey);
  if (aOver !== bOver) return aOver ? -1 : 1;

  // then by due date/time (scheduled first)
  const aDate = a.dueDate ?? null;
  const bDate = b.dueDate ?? null;
  if (aDate !== bDate) {
    if (aDate === null) return 1;
    if (bDate === null) return -1;
    if (aDate < bDate) return -1;
    if (aDate > bDate) return 1;
  }

  const aTime = safeStr(a.dueTime);
  const bTime = safeStr(b.dueTime);
  if (aTime !== bTime) return aTime < bTime ? -1 : 1;

  // stable-ish fallback: newest first
  const aCreated = safeStr(a.createdAt);
  const bCreated = safeStr(b.createdAt);
  if (aCreated !== bCreated) return aCreated > bCreated ? -1 : 1;

  return safeStr(a.id) < safeStr(b.id) ? -1 : 1;
}

