import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskFilters from './components/TaskFilters';
import DashboardStats from './components/DashboardStats';
import { setTasks } from './redux/taskSlice';
import './App.css';

function App() {
  const dispatch = useDispatch();

  // Load sample data for demonstration
  useEffect(() => {
    const sampleTasks = [
      {
        id: '1',
        title: 'Design Review',
        description: 'Review the new dashboard design with the team',
        status: 'review',
        priority: 'high',
        createdAt: new Date().toISOString(),
        dueDate: new Date(Date.now() + 86400000).toISOString(),
        assignedTo: 'John Doe',
        tags: ['design', 'review'],
        comments: []
      },
      {
        id: '2',
        title: 'Fix Navigation Bug',
        description: 'Fix the navigation menu not working on mobile',
        status: 'in-progress',
        priority: 'critical',
        createdAt: new Date().toISOString(),
        dueDate: new Date(Date.now() + 172800000).toISOString(),
        assignedTo: 'Jane Smith',
        tags: ['bug', 'mobile'],
        comments: []
      },
      {
        id: '3',
        title: 'Write Documentation',
        description: 'Write API documentation for the new endpoints',
        status: 'todo',
        priority: 'medium',
        createdAt: new Date().toISOString(),
        dueDate: new Date(Date.now() + 259200000).toISOString(),
        assignedTo: 'Bob Johnson',
        tags: ['documentation'],
        comments: []
      }
    ];

    dispatch(setTasks(sampleTasks));
  }, [dispatch]);

  return (
    <div className="App">
      <header className="app-header">
        <h1>Task Management Dashboard</h1>
        <p>Manage your tasks efficiently with Redux state management</p>
      </header>

      <main className="app-main">
        <DashboardStats />
        
        <div className="content-wrapper">
          <aside className="sidebar">
            <TaskForm />
          </aside>

          <section className="main-content">
            <TaskFilters />
            <TaskList />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;