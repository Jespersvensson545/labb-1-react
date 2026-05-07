import type { Todo } from '../types';
import TodoItem from './TodoItem'

interface Props {
    todos: Todo[];
    onUpdate: (id: number, changes: Partial<Omit<Todo, 'id'>>) => Promise<void>
    onDelete: (id: number) => Promise<void>;
}

function TodoList({ todos, onUpdate, onDelete}: Props) {
    if (todos.length === 0) {
        return <p className='empty'>inga uppgifter att visa</p>
    }

    return (
        <ul className='todo-list' aria-label='Uppgiftslista'>
            {todos.map(todo => (
                <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={onUpdate}
                onDelete={onDelete}
                />
            ))}
        </ul>
    )
}

export default TodoList;
