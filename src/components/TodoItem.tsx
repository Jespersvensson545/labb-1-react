import { useState } from 'react';
import type { Todo } from '../types';

interface Props {
  todo: Todo;
  onUpdate: (id: number, changes: Partial<Omit<Todo, 'id'>>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

function TodoItem({ todo, onUpdate, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  async function handleToggle() {
    await onUpdate(todo.id, { completed: !todo.completed });
  }

  async function handleSave() {
    if (editTitle.trim() === '') return;
    await onUpdate(todo.id, { title: editTitle.trim() });
    setIsEditing(false);
  }

  function handleCancel() {
    setEditTitle(todo.title);
    setIsEditing(false);
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="todo-edit">
          <input
            type="text"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            autoFocus
            aria-label="Redigera uppgift"
          />
          <button onClick={handleSave}>Spara</button>
          <button onClick={handleCancel}>Avbryt</button>
        </div>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            id={`todo-${todo.id}`}
          />
          <label htmlFor={`todo-${todo.id}`} className="todo-title">
            {todo.title}
          </label>
          <div className="todo-actions">
            <button
              onClick={() => setIsEditing(true)}
              aria-label={`Redigera "${todo.title}"`}
            >
              Redigera
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              aria-label={`Ta bort "${todo.title}"`}
              className="delete-btn"
            >
              Ta bort
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
