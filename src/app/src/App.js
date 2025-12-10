import React, { useState, useEffect } from 'react';
import './App.css';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { fetchTodos, createTodo } from './api';

function App() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  const loadTodos = async () => {
    try {
      const data = await fetchTodos();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError('Failed to load todos. Is the backend running?');
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAddTodo = async (description) => {
    try {
      const newTodo = await createTodo(description);
      setTodos([...todos, newTodo]);
    } catch (err) {
      setError('Failed to add todo. Please try again.');
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>My Tasks</h1>
          <p>Get things done, one at a time.</p>
        </header>

        <TodoForm onAdd={handleAddTodo} />

        {error && <div className="error-message">{error}</div>}

        <TodoList todos={todos} />
      </div>
    </div>
  );
}

export default App;
