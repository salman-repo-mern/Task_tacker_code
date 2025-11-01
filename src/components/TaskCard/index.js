import React, { useState } from "react";
import "./index.css";

export default function TaskCard({ task, onUpdate, onDelete }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValues, setEditValues] = useState({
        title: task.title,
        description: task.description,
        dueDate: task.dueDate,
        priority: task.priority
    });

    const handleSave = () => {
        onUpdate(task.id, editValues);
        setIsEditing(false);
    };

    return (
        <div
            className={`task-card priority-${task.priority?.toLowerCase()} 
            ${task.status === "Completed" ? "completed-task" : ""}`}
        >
            {isEditing ? (
                <div className="task-content">
                    <input
                        type="text"
                        value={editValues.title}
                        onChange={(e) => setEditValues({ ...editValues, title: e.target.value })}
                    />

                    <textarea
                        value={editValues.description}
                        onChange={(e) => setEditValues({ ...editValues, description: e.target.value })}
                    />

                    <input
                        type="date"
                        value={editValues.dueDate}
                        onChange={(e) => setEditValues({ ...editValues, dueDate: e.target.value })}
                    />

                    <select
                        value={editValues.priority}
                        onChange={(e) => setEditValues({ ...editValues, priority: e.target.value })}
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <button className="add-button" onClick={handleSave}>Save</button>
                    <button className="cancel-button" onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
            ) : (
                <>
                    <div className="task-content">
                        <strong className="task-title">{task.title}</strong>
                        <p className="meta">{task.description}</p>
                        <small className="meta">Due: {task.dueDate}</small>
                    </div>

                    <div className="controls">
                        <select
                            value={task.status}
                            onChange={(e) => onUpdate(task.id, { status: e.target.value })}
                        >
                            <option>Open</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                        </select>

                        <button className="delete-btn" onClick={() => onDelete(task.id)}>
                            Delete
                        </button>

                        <button className="edit-button" onClick={() => setIsEditing(true)}>Edit</button>
                    </div>
                </>
            )}
        </div>
    );
}
