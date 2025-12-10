import React, { useState } from 'react';

export const TodoForm = ({ onAdd }) => {
    const [description, setDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!description.trim()) return;

        setIsLoading(true);
        try {
            await onAdd(description);
            setDescription('');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <div className="input-group">
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What needs to be done?"
                    disabled={isLoading}
                    className="todo-input"
                />
                <button type="submit" disabled={isLoading || !description.trim()} className="todo-button">
                    {isLoading ? 'Adding...' : 'Add Task'}
                </button>
            </div>
        </form>
    );
};
