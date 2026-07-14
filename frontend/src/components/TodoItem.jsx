function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={() => onToggle(todo)}
        />
        <div>
          <span className="todo-title">{todo.title}</span>
          {todo.description && <p className="todo-description">{todo.description}</p>}
        </div>
      </div>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>✕</button>
    </div>
  );
}

export default TodoItem;
