import React, { Component } from "react";
import TaskCard from "../TaskCard";
import "./index.css";

class TaskList extends Component {
    render() {
        const { tasks, onUpdate, onDelete } = this.props;
        if (!tasks.length) {
            return (
                <div className="task-list-empty">
                    <p>No tasks found.</p>
                </div>
            );
        }
        return (
            <div className="task-list-card">
                <h3>
                    Tasks (<span className="tasks-length">{tasks.length}</span>)
                </h3>
                <div className="task-list-container">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onUpdate={onUpdate}
                            onDelete={onDelete}
                        />

                    ))}
                </div>
            </div>
        );
    }
}

export default TaskList