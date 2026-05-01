import React, { useState } from 'react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { useTasks } from '../state/TaskContext';
import '../styles/Calendar.css';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { tasks, toggleTask } = useTasks();

  const startDate = startOfWeek(currentDate, { weekStartsOn: 1 }); // Monday start

  const weekDays = [...Array(7)].map((_, i) => addDays(startDate, i));

  const handlePrevWeek = () => setCurrentDate(addDays(currentDate, -7));
  const handleNextWeek = () => setCurrentDate(addDays(currentDate, 7));

  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
  const dayTasks = tasks.filter(task => task.dueDate === selectedDateStr);

  return (
    <div className="page-container calendar-page">
      <header className="page-header">
        <h1 className="text-gradient">Schedule</h1>
      </header>

      <div className="glass-panel" style={{ padding: '1rem' }}>
        <div className="week-selector">
          <button onClick={handlePrevWeek}><ChevronLeft size={20} /></button>
          <h2>{format(currentDate, 'MMMM yyyy')}</h2>
          <button onClick={handleNextWeek}><ChevronRight size={20} /></button>
        </div>

        <div className="days-grid">
          {weekDays.map(day => {
            const isSelected = isSameDay(day, selectedDate);
            const hasTasks = tasks.some(t => t.dueDate === format(day, 'yyyy-MM-dd'));
            return (
              <div 
                key={day.toISOString()} 
                className={`day-col ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedDate(day)}
              >
                <span className="day-name">{format(day, 'EEE')}</span>
                <span className="day-number">{format(day, 'd')}</span>
                {hasTasks && <div className="day-indicator" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="calendar-tasks">
        <h3>Tasks for {format(selectedDate, 'MMM d, yyyy')}</h3>
        <div className="task-list">
          {dayTasks.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No tasks scheduled.</p>
          ) : (
            dayTasks.map(task => (
              <div key={task.id} className={`task-item-preview glass-panel ${task.completed ? 'completed' : ''}`} style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '1rem' }} onClick={() => toggleTask(task.id)}>
                {task.completed ? <CheckCircle2 className="check-icon" size={24} /> : <Circle className="check-icon" size={24} />}
                <span className="task-title-preview" style={{ flex: 1, fontSize: '1rem' }}>{task.title}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
