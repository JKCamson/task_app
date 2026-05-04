import { useMemo } from 'react';
import { getDailyVerse } from '../utils/verses';
import { CheckCircle2, Clock, Circle } from 'lucide-react';
import { useTasks } from '../state/useTasks';
import { compareTasksForList, getLocalTodayKey, matchesFilter } from '../utils/taskView';
import '../styles/Home.css';

const Home = () => {
  const { tasks, toggleTask } = useTasks();

  const verse = useMemo(() => getDailyVerse(), []);

  const todayKey = getLocalTodayKey();

  const todayTasks = useMemo(() => {
    return tasks
      .filter((t) => matchesFilter(t, 'today', todayKey))
      .slice()
      .sort((a, b) => compareTasksForList(a, b, todayKey));
  }, [tasks, todayKey]);

  const completedCount = todayTasks.filter(t => t.completed).length;
  const pendingCount = todayTasks.length - completedCount;

  return (
    <div className="page-container home-page">
      <header className="home-header">
        <h1 className="text-gradient">Good Morning</h1>
        <p className="date-text">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </header>

      <section className="verse-card glass-panel">
        <div className="verse-content">
          <p className="verse-text">"{verse.text}"</p>
          <p className="verse-ref">— {verse.reference}</p>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="stat-card glass-panel">
          <div className="stat-icon pending"><Clock size={24} /></div>
          <div className="stat-info">
            <h3>{pendingCount}</h3>
            <p>Pending Tasks</p>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon completed"><CheckCircle2 size={24} /></div>
          <div className="stat-info">
            <h3>{completedCount}</h3>
            <p>Completed</p>
          </div>
        </div>
      </section>

      <section className="today-tasks">
        <h2>Today's Focus</h2>
        <div className="glass-panel task-list-preview">
           {todayTasks.length === 0 ? (
             <p className="empty-state">No tasks for today. Take a break or add one!</p>
           ) : (
             <div className="task-preview-items">
               {todayTasks.slice(0, 3).map(task => (
                 <div key={task.id} className={`task-item-preview ${task.completed ? 'completed' : ''}`} onClick={() => toggleTask(task.id)}>
                   {task.completed ? <CheckCircle2 className="check-icon" size={20} /> : <Circle className="check-icon" size={20} />}
                   <span className="task-title-preview">{task.title}</span>
                 </div>
               ))}
               {todayTasks.length > 3 && <p className="more-tasks">+{todayTasks.length - 3} more tasks...</p>}
             </div>
           )}
        </div>
      </section>
    </div>
  );
};

export default Home;
