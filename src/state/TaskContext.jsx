import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('daily_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('daily_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title, dueDate = null, dueTime = '', recurrence = 'none') => {
    const newTask = {
      id: uuidv4(),
      title,
      completed: false,
      dueDate,
      dueTime,
      recurrence,
      notified: false,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [...prev, newTask]);
  };

  const editTask = (id, updatedFields) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updatedFields } : task
    ));
  };

  const calculateNextDate = (currentDate, recurrence) => {
    if (!currentDate) return null;
    const date = new Date(currentDate);
    // Note: new Date("YYYY-MM-DD") creates UTC date, keeping it simple
    if (recurrence === 'daily') date.setUTCDate(date.getUTCDate() + 1);
    else if (recurrence === 'weekly') date.setUTCDate(date.getUTCDate() + 7);
    else if (recurrence === 'monthly') date.setUTCMonth(date.getUTCMonth() + 1);
    return date.toISOString().split('T')[0];
  };

  const toggleTask = (id) => {
    setTasks(prev => {
      const taskIndex = prev.findIndex(t => t.id === id);
      if (taskIndex === -1) return prev;
      
      const task = prev[taskIndex];
      const isCompleting = !task.completed;
      let newTasks = [...prev];
      
      newTasks[taskIndex] = { ...task, completed: isCompleting };

      if (isCompleting && task.recurrence && task.recurrence !== 'none' && task.dueDate) {
        const nextDate = calculateNextDate(task.dueDate, task.recurrence);
        const hasNext = prev.some(t => t.title === task.title && t.dueDate === nextDate);
        if (!hasNext) {
          const nextTask = {
            ...task,
            id: uuidv4(),
            dueDate: nextDate,
            completed: false,
            notified: false,
            createdAt: new Date().toISOString()
          };
          newTasks.push(nextTask);
        }
      }
      return newTasks;
    });
  };

  const markNotified = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, notified: true } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const loadTemplate = (date) => {
    const templateTasks = [
      { id: uuidv4(), title: 'Morning Workout', completed: false, dueDate: date, dueTime: '07:00', recurrence: 'daily', notified: false, createdAt: new Date().toISOString() },
      { id: uuidv4(), title: 'Check Emails & Plan Day', completed: false, dueDate: date, dueTime: '08:30', recurrence: 'daily', notified: false, createdAt: new Date().toISOString() },
      { id: uuidv4(), title: 'Deep Work Session', completed: false, dueDate: date, dueTime: '10:00', recurrence: 'none', notified: false, createdAt: new Date().toISOString() },
      { id: uuidv4(), title: 'Review Daily Goals', completed: false, dueDate: date, dueTime: '17:00', recurrence: 'daily', notified: false, createdAt: new Date().toISOString() },
    ];
    setTasks(prev => [...prev, ...templateTasks]);
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, editTask, toggleTask, deleteTask, markNotified, loadTemplate }}>
      {children}
    </TaskContext.Provider>
  );
};
