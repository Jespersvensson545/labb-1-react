import type { Todo, CreateTodoInput } from '../types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

//GET funktion upp till 20 uppgifter
export async function getTodos(): Promise<Todo[]>{
    const res = await fetch(`${BASE_URL}/todos?_limit=20`);
    if (!res.ok) throw new Error('Kunde inte hämta uppgifter');
    return res.json()
}

//Post- skapar en ny uppgift
export async function createTodo(input: CreateTodoInput): Promise<Todo> {
    const res = await fetch(`${BASE_URL}/todos`,{
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error('Kunde inte skapa uppgift');
    return res.json();

}

//PUT Uppdaterar uppgifeter
export async function updateTodo(todo: Todo): Promise<Todo> {
    const res = await fetch(`${BASE_URL}/todos/${todo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(todo),
    });
    if (!res.ok) throw new Error('Kunde inte uppdatera uppgiften');
    return res.json();
}

//DELETE tar bort uppgift
export async function deleteTodo(id:number): Promise<void> {
    const res = await fetch(`${BASE_URL}/todos/${id}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Kunde inte ta bort uppgiften')

}
