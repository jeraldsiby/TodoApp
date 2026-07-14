import { useState, useEffect } from 'react';
import todoApi from './api/todoApi';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [error, setError] = useState('');

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const response = await todoApi.getAll();
      setTodos(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load tasks. Is the backend running?');
    }
  };

  const handleAdd = async (todo) => {
    try {
      const response = await todoApi.create(todo);
      setTodos([response.data, ...todos]);
      setError('');
    } catch (err) {
      setError('Failed to add task.');
    }
  };

  const handleToggle = async (todo) => {
    try {
      const updated = { ...todo, isCompleted: !todo.isCompleted };
      await todoApi.update(todo.id, updated);
      setTodos(todos.map(t => t.id === todo.id ? updated : t));
    } catch (err) {
      setError('Failed to update task.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await todoApi.delete(id);
      setTodos(todos.filter(t => t.id !== id));
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  return (
    <div className="app">
      <h1>📝 Todo Task Manager</h1>
      
      {error && <div className="error">{error}</div>}
      
      <TodoForm onAdd={handleAdd} />
      
      <div className="filters">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Active</button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Completed</button>
      </div>

      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty">No tasks to show.</p>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      <div className="stats">
        {todos.length > 0 && (
          <span>{todos.filter(t => !t.isCompleted).length} task(s) remaining</span>
        )}
      </div>
    </div>
  );
}

export default App;
