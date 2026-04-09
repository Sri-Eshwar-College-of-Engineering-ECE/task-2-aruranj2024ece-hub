import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSearchTerm,
  setStatusFilter,
  setPriorityFilter,
  setSortBy,
  setSortOrder,
  resetFilters
} from '../redux/filterSlice';
import './TaskFilters.css';

const TaskFilters = () => {
  const dispatch = useDispatch();
  const filters = useSelector(state => state.filters);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'review', label: 'Review' },
    { value: 'done', label: 'Done' }
  ];

  const priorityOptions = [
    { value: 'all', label: 'All Priority' },
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' }
  ];

  const sortOptions = [
    { value: 'createdAt', label: 'Created Date' },
    { value: 'dueDate', label: 'Due Date' },
    { value: 'title', label: 'Title' },
    { value: 'priority', label: 'Priority' }
  ];

  return (
    <div className="filters-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          className="search-input"
        />
      </div>

      <div className="filters-row">
        <div className="filter-group">
          <label>Status:</label>
          <select
            value={filters.statusFilter}
            onChange={(e) => dispatch(setStatusFilter(e.target.value))}
            className="filter-select"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Priority:</label>
          <select
            value={filters.priorityFilter}
            onChange={(e) => dispatch(setPriorityFilter(e.target.value))}
            className="filter-select"
          >
            {priorityOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select
            value={filters.sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className="filter-select"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Order:</label>
          <select
            value={filters.sortOrder}
            onChange={(e) => dispatch(setSortOrder(e.target.value))}
            className="filter-select"
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>

        <button
          onClick={() => dispatch(resetFilters())}
          className="reset-filters-btn"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default TaskFilters;