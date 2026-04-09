import React from 'react';
import { useSelector } from 'react-redux';
import './DashboardStats.css';

const DashboardStats = () => {
  const { tasks } = useSelector(state => state.tasks);

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    review: tasks.filter(t => t.status === 'review').length,
    done: tasks.filter(t => t.status === 'done').length,
    highPriority: tasks.filter(t => t.priority === 'high' || t.priority === 'critical').length,
    overdue: tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done').length,
  };

  const completionRate = stats.total > 0 
    ? Math.round((stats.done / stats.total) * 100) 
    : 0;

  return (
    <div className="dashboard-stats">
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <span className="stat-label">Total Tasks</span>
            <span className="stat-value">{stats.total}</span>
          </div>
        </div>

        <div className="stat-card todo">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <span className="stat-label">To Do</span>
            <span className="stat-value">{stats.todo}</span>
          </div>
        </div>

        <div className="stat-card in-progress">
          <div className="stat-icon">⚙️</div>
          <div className="stat-content">
            <span className="stat-label">In Progress</span>
            <span className="stat-value">{stats.inProgress}</span>
          </div>
        </div>

        <div className="stat-card review">
          <div className="stat-icon">👀</div>
          <div className="stat-content">
            <span className="stat-label">Review</span>
            <span className="stat-value">{stats.review}</span>
          </div>
        </div>

        <div className="stat-card done">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <span className="stat-label">Completed</span>
            <span className="stat-value">{stats.done}</span>
          </div>
        </div>

        <div className="stat-card high-priority">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <span className="stat-label">High Priority</span>
            <span className="stat-value">{stats.highPriority}</span>
          </div>
        </div>

        <div className="stat-card overdue">
          <div className="stat-icon">⏰</div>
          <div className="stat-content">
            <span className="stat-label">Overdue</span>
            <span className="stat-value">{stats.overdue}</span>
          </div>
        </div>

        <div className="stat-card completion">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <span className="stat-label">Completion Rate</span>
            <span className="stat-value">{completionRate}%</span>
          </div>
        </div>
      </div>

      <div className="progress-bar-container">
        <div 
          className="progress-bar" 
          style={{ width: `${completionRate}%` }}
        ></div>
      </div>
    </div>
  );
};

export default DashboardStats;