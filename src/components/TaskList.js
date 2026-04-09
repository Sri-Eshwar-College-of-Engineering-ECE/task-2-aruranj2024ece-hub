import React from 'react';
import { useSelector } from 'react-redux';
import TaskCard from './TaskCard';
import './TaskList.css';

const TaskList = () => {
  const { tasks } = useSelector(state => state.tasks);
  const filters = useSelector(state => state.filters);

  // Filter and sort tasks
  const getFilteredTasks = () => {
    let filteredTasks = [...tasks];

    // Search filter
    if (filters.searchTerm) {
      filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        task.description?.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (filters.statusFilter !== 'all') {
      filteredTasks = filteredTasks.filter(task =>
        task.status === filters.statusFilter
      );
    }

    // Priority filter
    if (filters.priorityFilter !== 'all') {
      filteredTasks = filteredTasks.filter(task =>
        task.priority === filters.priorityFilter
      );
    }

    // Sorting
    filteredTasks.sort((a, b) => {
      let aValue = a[filters.sortBy];
      let bValue = b[filters.sortBy];

      if (filters.sortBy === 'dueDate' || filters.sortBy === 'createdAt') {
        aValue = new Date(aValue || 0).getTime();
        bValue = new Date(bValue || 0).getTime();
      }

      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filteredTasks;
  };

  const filteredTasks = getFilteredTasks();

  // Group tasks by status
  const tasksByStatus = {
    todo: filteredTasks.filter(task => task.status === 'todo'),
    'in-progress': filteredTasks.filter(task => task.status === 'in-progress'),
    review: filteredTasks.filter(task => task.status === 'review'),
    done: filteredTasks.filter(task => task.status === 'done')
  };

  const statusTitles = {
    todo: 'To Do',
    'in-progress': 'In Progress',
    review: 'Review',
    done: 'Completed'
  };

  return (
    <div className="task-list-container">
      <div className="task-columns">
        {Object.entries(tasksByStatus).map(([status, statusTasks]) => (
          <div key={status} className="task-column">
            <div className="column-header">
              <h3>{statusTitles[status]}</h3>
              <span className="task-count">{statusTasks.length}</span>
            </div>
            <div className="column-content">
              {statusTasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
              {statusTasks.length === 0 && (
                <p className="no-tasks">No tasks</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;