import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, updateTaskStatus, addComment } from '../redux/taskSlice';
import './TaskCard.css';

const TaskCard = ({ task }) => {
  const dispatch = useDispatch();
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  const getPriorityColor = (priority) => {
    const colors = {
      low: '#28a745',
      medium: '#ffc107',
      high: '#fd7e14',
      critical: '#dc3545'
    };
    return colors[priority] || '#6c757d';
  };

  const getStatusColor = (status) => {
    const colors = {
      todo: '#6c757d',
      'in-progress': '#007bff',
      review: '#ffc107',
      done: '#28a745'
    };
    return colors[status] || '#6c757d';
  };

  const handleStatusChange = (e) => {
    dispatch(updateTaskStatus({
      id: task.id,
      status: e.target.value
    }));
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      dispatch(addComment({
        taskId: task.id,
        comment: newComment
      }));
      setNewComment('');
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(task.id));
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <button onClick={handleDelete} className="delete-btn">×</button>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <div className="meta-item">
          <span className="meta-label">Status:</span>
          <select
            value={task.status}
            onChange={handleStatusChange}
            className="status-select"
            style={{ backgroundColor: getStatusColor(task.status) }}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="review">Review</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="meta-item">
          <span className="meta-label">Priority:</span>
          <span 
            className="priority-badge"
            style={{ backgroundColor: getPriorityColor(task.priority) }}
          >
            {task.priority}
          </span>
        </div>

        {task.dueDate && (
          <div className="meta-item">
            <span className="meta-label">Due:</span>
            <span className="due-date">{formatDate(task.dueDate)}</span>
          </div>
        )}

        {task.assignedTo && (
          <div className="meta-item">
            <span className="meta-label">Assigned to:</span>
            <span className="assignee">{task.assignedTo}</span>
          </div>
        )}
      </div>

      {task.tags && task.tags.length > 0 && (
        <div className="tags-container">
          {task.tags.map((tag, index) => (
            <span key={index} className="tag">#{tag}</span>
          ))}
        </div>
      )}

      <div className="task-footer">
        <span className="created-date">
          Created: {formatDate(task.createdAt)}
        </span>
        <button 
          className="comments-toggle"
          onClick={() => setShowComments(!showComments)}
        >
          Comments ({task.comments?.length || 0})
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <div className="comments-list">
            {task.comments?.map((comment, index) => (
              <div key={index} className="comment">
                <p className="comment-text">{comment.text}</p>
                <span className="comment-date">
                  {formatDate(comment.createdAt)}
                </span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddComment} className="comment-form">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="comment-input"
            />
            <button type="submit" className="comment-submit">Post</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default TaskCard;