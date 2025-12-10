import React from 'react';

export const TodoList = ({ todos }) => {
    if (!todos.length) {
        return <div className="empty-state">No tasks yet. Add one above!</div>;
    }

    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <li key={todo._id} className="todo-item">
                    <span className="todo-text">{todo.description}</span>
                </li>
            ))}
        </ul>
    );
};
