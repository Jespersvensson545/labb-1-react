import React, { useState } from "react";

interface Props {
    onSubmit:(title: string) => Promise<void>;
}

function TodoForm({ onSubmit}: Props) {
    const [title, setTitle] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (title.trim() === '') return;
        setSubmitting(true);
        await onSubmit(title.trim());
        setTitle('');
        setSubmitting(false);
    }

    return (
        <form onSubmit={handleSubmit} className="todo-form" aria-label="lägg till ny uppgift">
            <label htmlFor="new-todo">Ny uppgift</label>
            <div className="form-row">
                <input
                id="new-todo"
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="skriv en uppgift"
                disabled={submitting}
                />
                <button type="submit" disabled={submitting || title.trim() === '' }>
                    {submitting ? 'lägger till...' : 'lägg till'}
                </button>
            </div>
        </form>
    );
}

export default TodoForm;
