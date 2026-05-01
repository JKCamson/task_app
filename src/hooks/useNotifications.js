import { useEffect } from 'react';
import { useTasks } from '../state/TaskContext';

export const useNotifications = () => {
  const { tasks, markNotified } = useTasks();

  useEffect(() => {
    // Request permission on mount
    if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    const checkTasks = () => {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;

      const now = new Date();
      
      tasks.forEach(task => {
        if (!task.completed && !task.notified && task.dueDate && task.dueTime) {
          // Construct a Date object for the task's due time
          const taskDateStr = `${task.dueDate}T${task.dueTime}:00`;
          const taskTime = new Date(taskDateStr);
          
          if (isNaN(taskTime.getTime())) return;

          // Calculate difference in minutes
          const diffMs = taskTime - now;
          const diffMins = Math.floor(diffMs / 60000);

          // If task is due in 15 minutes or less (and not in the past more than an hour)
          if (diffMins <= 15 && diffMins >= -60) {
            new Notification('Task Near: ' + task.title, {
              body: `Due at ${task.dueTime}`,
              icon: '/vite.svg' // default vite icon as placeholder
            });
            markNotified(task.id);
          }
        }
      });
    };

    const interval = setInterval(checkTasks, 60000); // Check every minute
    checkTasks(); // Check immediately on mount

    return () => clearInterval(interval);
  }, [tasks, markNotified]);
};
