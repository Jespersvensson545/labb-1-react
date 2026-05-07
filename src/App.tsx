import { useState, useEffect } from 'react'
import { getTodos, createTodo, updateTodo, deleteTodo } from './api/todoApi';
import type { Todo } from './types';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css'

function App() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchTodos();
    }, []);

    async function fetchTodos() {
        try {
            setLoading(true);
            setError(null);
            const data = await getTodos();
            setTodos(data);
        }   catch (err) {
            setError(err instanceof Error ? err.message : 'något gick fel');
        }   finally {
            setLoading(false);
        }

    }

    async function handleCreate(title: string) {
        try {
            const newTodo = await createTodo({ title, completed: false, userId: 1});
            setTodos(prev => [{...newTodo, id: Date.now() }, ...prev]);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'kunde inte skapa uppgift');
        }
    }

    async function handleUpdate(id: number, changes: Partial<Omit<Todo, 'id'>>) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    try {
        const updated = { ...todo, ...changes };
        await updateTodo(updated);
        setTodos(prev => prev.map(t => t.id === id ? updated : t));
    } catch (err) {
        setError(err instanceof Error ? err.message : 'Kunde inte uppdatera uppgift');
    }
}


    async function handleDelete(id: number) {
        try {
            await deleteTodo(id);
            setTodos(prev => prev.filter(t => t.id !== id))
        }   catch (err) {
            setError(err instanceof Error ? err.message : 'kunde inte ta bort uppgift')
        }

    }

    const done = todos.filter(t => t.completed).length;

    return (
        <div className='app'>
            <header className='app-header'>
                <h1>Uppgiftshanterare</h1>
                <p>Data hämtas från JSONPlaceholder API</p>
            </header>

            <main>
                <TodoForm onSubmit={handleCreate}/>

                {error && (
                    <div role='alert' className='error-banner'>
                        <span>{error}</span>
                        <button onClick={() => setError(null)} aria-label="stäng felmedelande"></button>
                    </div>
                )}

                {loading ? (
                    <p className='loading' aria-live='polite'>Laddar uppgifter</p>
                ) : (
                    <>
                      <p className='todo-stats'>
                        {done} av {todos.length} uppgifter slutförda
                      </p>
                      <TodoList todos={todos} onUpdate={handleUpdate} onDelete={handleDelete}/>


                    </>
                )}
            </main>
        </div>
    )

}

export default App
