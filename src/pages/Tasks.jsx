import { useMemo, useState } from 'react';
import { Plus, Trash2, Circle, CheckCircle2, Calendar as CalIcon, Wand2, Clock, Repeat, Edit2, X, Save } from 'lucide-react';
import { useTasks } from '../state/useTasks';
import { compareTasksForList, getLocalTodayKey, matchesFilter } from '../utils/taskView';
import '../styles/Tasks.css';

const Tasks = () => {
  const { tasks, addTask, editTask, toggleTask, deleteTask, loadTemplate } = useTasks();
  
  // Add Form State
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [recurrence, setRecurrence] = useState('none');

  // Edit State
  const [editingId, setEditingId] = useState(null);
  const [editFields, setEditFields] = useState({});

  const todayKey = getLocalTodayKey();

  const [filter, setFilter] = useState('all');

  const { filteredTasks, counts } = useMemo(() => {
    const nextCounts = { all: tasks.length, today: 0, upcoming: 0, completed: 0 };
    for (const t of tasks) {
      if (matchesFilter(t, 'today', todayKey)) nextCounts.today += 1;
      if (matchesFilter(t, 'upcoming', todayKey)) nextCounts.upcoming += 1;
      if (matchesFilter(t, 'completed', todayKey)) nextCounts.completed += 1;
    }

    const nextFiltered = tasks
      .filter((t) => matchesFilter(t, filter, todayKey))
      .slice()
      .sort((a, b) => compareTasksForList(a, b, todayKey));

    return { filteredTasks: nextFiltered, counts: nextCounts };
  }, [filter, tasks, todayKey]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask(newTaskTitle, dueDate || null, dueTime, recurrence);
    setNewTaskTitle('');
    setDueDate('');
    setDueTime('');
    setRecurrence('none');
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditFields({
      title: task.title,
      dueDate: task.dueDate || '',
      dueTime: task.dueTime || '',
      recurrence: task.recurrence || 'none'
    });
  };

  const saveEdit = (id) => {
    if (!editFields.title.trim()) return;
    editTask(id, {
      ...editFields,
      dueDate: editFields.dueDate || null,
      notified: false // reset notification if edited
    });
    setEditingId(null);
  };

  const renderTaskForm = (isEdit = false, id = null) => {
    const title = isEdit ? editFields.title : newTaskTitle;
    const setTitle = isEdit ? (v) => setEditFields(f => ({ ...f, title: v })) : setNewTaskTitle;
    const date = isEdit ? editFields.dueDate : dueDate;
    const setDate = isEdit ? (v) => setEditFields(f => ({ ...f, dueDate: v })) : setDueDate;
    const time = isEdit ? editFields.dueTime : dueTime;
    const setTime = isEdit ? (v) => setEditFields(f => ({ ...f, dueTime: v })) : setDueTime;
    const rec = isEdit ? editFields.recurrence : recurrence;
    const setRec = isEdit ? (v) => setEditFields(f => ({ ...f, recurrence: v })) : setRecurrence;

    return (
      <form onSubmit={(e) => { e.preventDefault(); isEdit ? saveEdit(id) : handleAdd(e); }} className="add-task-form glass-panel" style={{ padding: '1rem', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder={isEdit ? "Edit title..." : "What needs to be done?"} 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', marginBottom: '0.5rem', background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-color)', borderRadius: 0 }}
            autoFocus={isEdit}
          />
          {isEdit && <button type="button" onClick={() => setEditingId(null)} className="btn-icon" style={{ marginLeft: '0.5rem' }}><X size={18} /></button>}
        </div>
        
        <div className="task-form-controls" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div className="input-group">
            <CalIcon size={16} color="var(--text-muted)" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="input-group">
            <Clock size={16} color="var(--text-muted)" />
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
          <div className="input-group">
            <Repeat size={16} color="var(--text-muted)" />
            <select value={rec} onChange={(e) => setRec(e.target.value)}>
              <option value="none">Does not repeat</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          
          <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
            {isEdit ? <><Save size={18} /> Save</> : <><Plus size={18} /> Add</>}
          </button>
        </div>
      </form>
    );
  };

  return (
    <div className="page-container tasks-page">
      <header className="page-header" style={{ marginBottom: '1rem' }}>
        <h1 className="text-gradient">My Tasks</h1>
        <button 
          className="btn-icon" 
          onClick={() => loadTemplate(dueDate || todayKey)} 
          title="Load Daily Template"
          style={{ color: 'var(--primary)', border: '1px solid var(--primary-glow)' }}
        >
          <Wand2 size={20} />
          <span style={{ fontSize: '0.8rem', marginLeft: '0.25rem', fontWeight: '600' }}>Template</span>
        </button>
      </header>

      <div className="task-filters">
        <button
          type="button"
          className={`filter-chip ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All <span className="filter-count">{counts.all}</span>
        </button>
        <button
          type="button"
          className={`filter-chip ${filter === 'today' ? 'active' : ''}`}
          onClick={() => setFilter('today')}
          title="Overdue + due today + unscheduled"
        >
          Today <span className="filter-count">{counts.today}</span>
        </button>
        <button
          type="button"
          className={`filter-chip ${filter === 'upcoming' ? 'active' : ''}`}
          onClick={() => setFilter('upcoming')}
        >
          Upcoming <span className="filter-count">{counts.upcoming}</span>
        </button>
        <button
          type="button"
          className={`filter-chip ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed <span className="filter-count">{counts.completed}</span>
        </button>
      </div>

      {renderTaskForm()}

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>No tasks yet.</p>
        ) : (
          filteredTasks.map(task => {
            if (editingId === task.id) {
              return <div key={task.id} style={{ marginBottom: '0.5rem' }}>{renderTaskForm(true, task.id)}</div>;
            }

            return (
              <div key={task.id} className={`task-card glass-panel ${task.completed ? 'completed' : ''}`}>
                <button className={`check-btn ${task.completed ? 'completed-icon' : ''}`} onClick={() => toggleTask(task.id)}>
                  {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </button>
                
                <div className="task-content">
                  <span className="task-title">{task.title}</span>
                  <div className="task-meta" style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {task.dueDate && (
                      <span style={{ color: task.dueDate < todayKey && !task.completed ? 'var(--danger)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <CalIcon size={12} /> {task.dueDate}
                      </span>
                    )}
                    {task.dueTime && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={12} /> {task.dueTime}
                      </span>
                    )}
                    {task.recurrence !== 'none' && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)' }}>
                        <Repeat size={12} /> {task.recurrence}
                      </span>
                    )}
                  </div>
                </div>

                <div className="task-actions" style={{ display: 'flex', gap: '0.25rem' }}>
                  <button className="action-btn" onClick={() => startEdit(task)}>
                    <Edit2 size={18} />
                  </button>
                  <button className="delete-btn action-btn" onClick={() => deleteTask(task.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Tasks;
