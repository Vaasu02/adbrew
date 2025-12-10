const API_URL = 'http://localhost:8000/todos/';

export const fetchTodos = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error('Failed to fetch todos');
    }
    return response.json();
};

export const createTodo = async (description) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description }),
    });
    if (!response.ok) {
        throw new Error('Failed to create todo');
    }
    return response.json();
};
