import React, { Component } from "react";
import "./index.css";

function addDaysISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
}

class TaskForm extends Component {
    state = {
        show: false,
        title: "",
        desc: "",
        priority: "Medium",
        dueDate: addDaysISO(3),
        status: "Open",
    };


    openModal = () => {
        this.setState({ show: true });
    };

    closeModal = () => {
        this.setState({ show: false });
    };

    reset = () => {
        this.setState({
            title: "",
            desc: "",
            priority: "Medium",
            dueDate: addDaysISO(3),
            status: "Open",
        });
    };

    submit = (e) => {
        e.preventDefault();
        const { title, desc, priority, dueDate, status } = this.state;
        const { onAdd } = this.props;

        if (!title.trim()) return alert("Title is required");

        onAdd({ title, description: desc, priority, dueDate, status });

        this.reset();
        this.closeModal();
    };

    render() {
        const { show, title, desc, priority, dueDate, status } = this.state;

        return (
            <>
                <button className="fab-btn" onClick={this.openModal}>+</button>

                {show && (
                    <div className="modal-overlay" onClick={this.closeModal}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <h2>Add Task</h2>
                            <form onSubmit={this.submit} className="task-form-card">
                                <div className="row">
                                    <input
                                        value={title}
                                        onChange={(e) => this.setState({ title: e.target.value })}
                                        placeholder="Title"
                                    />

                                    <select
                                        value={priority}
                                        onChange={(e) => this.setState({ priority: e.target.value })}
                                    >
                                        <option>High</option>
                                        <option>Medium</option>
                                        <option>Low</option>
                                    </select>
                                </div>

                                <div className="row">
                                    <input
                                        type="date"
                                        value={dueDate}
                                        onChange={(e) => this.setState({ dueDate: e.target.value })}
                                    />

                                    <select
                                        value={status}
                                        onChange={(e) => this.setState({ status: e.target.value })}
                                    >
                                        <option>Open</option>
                                        <option>In Progress</option>
                                        <option>Completed</option>
                                    </select>
                                </div>

                                <textarea
                                    value={desc}
                                    onChange={(e) => this.setState({ desc: e.target.value })}
                                    placeholder="Description"
                                />

                                <div className="btn-row">
                                    <button type="submit" className="add-button">Add</button>
                                    <button type="button" className="cancel-button" onClick={this.closeModal}>
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </>
        );
    }
}
export default TaskForm