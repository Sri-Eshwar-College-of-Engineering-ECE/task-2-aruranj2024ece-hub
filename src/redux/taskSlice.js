import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.tasks.push(action.payload);
      },
      prepare: (taskData) => ({
        payload: {
          id: nanoid(),
          title: taskData.title,
          description: taskData.description,
          status: taskData.status || 'todo',
          priority: taskData.priority || 'medium',
          createdAt: new Date().toISOString(),
          dueDate: taskData.dueDate,
          assignedTo: taskData.assignedTo,
          tags: taskData.tags || [],
          comments: [],
        },
      }),
    },
    
    updateTask: (state, action) => {
      const { id, updates } = action.payload;
      const existingTask = state.tasks.find(task => task.id === id);
      if (existingTask) {
        Object.assign(existingTask, updates);
      }
    },
    
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    
    updateTaskStatus: (state, action) => {
      const { id, status } = action.payload;
      const task = state.tasks.find(task => task.id === id);
      if (task) {
        task.status = status;
      }
    },
    
    addComment: (state, action) => {
      const { taskId, comment } = action.payload;
      const task = state.tasks.find(task => task.id === taskId);
      if (task) {
        task.comments.push({
          id: nanoid(),
          text: comment,
          createdAt: new Date().toISOString(),
        });
      }
    },
    
    setTasks: (state, action) => {
      state.tasks = action.payload;
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
  addComment,
  setTasks,
  setLoading,
  setError,
} = taskSlice.actions;

export default taskSlice.reducer;