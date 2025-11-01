import React, { Component } from "react";
import "./App.css";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import InsightsPanel from "./components/InsightsPanel";
import axios from "axios";

export default class App extends Component {
  state = {
    tasks: [],
    insights: null,
    filterStatus: "All",
    sortDir: "asc",
    search: "",
  };

  componentDidMount() {
    this.fetchTasks();
    this.fetchInsights();
  }

  fetchTasks = async () => {
    const res = await axios.get("http://localhost:4000/tasks");

    const normalized = res.data.map(t => ({
      ...t,
      dueDate: t.due_date,
    }));

    this.setState({ tasks: normalized });
  };

  fetchInsights = async () => {
    const res = await axios.get("http://localhost:4000/insights");
    this.setState({ insights: res.data });
  };

  addTask = async (payload) => {
    await axios.post("http://localhost:4000/tasks", payload);
    this.fetchTasks();
    this.fetchInsights();
  };

  deleteTask = async (id) => {
    await axios.delete(`http://localhost:4000/tasks/${id}`);
    this.fetchTasks();
    this.fetchInsights();
  };


  updateTask = async (id, patch) => {
    await axios.patch(`http://localhost:4000/tasks/${id}`, patch);
    this.fetchTasks();
    this.fetchInsights();
  };

  handleSearch = (search) => {
    this.setState({ search });
  };

  render() {
    const { tasks, filterStatus, search, sortDir, insights } = this.state;

    const visibleTasks = tasks
      .filter((t) => (filterStatus === "All" ? true : t.status === filterStatus))
      .filter((t) => {
        const text = `${t.title} ${t.description}`.toLowerCase();
        return text.includes(search.toLowerCase());
      })
      .sort((a, b) =>
        sortDir === "asc"
          ? new Date(a.dueDate) - new Date(b.dueDate)
          : new Date(b.dueDate) - new Date(a.dueDate)
      );

    return (
      <div className="app">
        <Header search={search} setSearch={this.handleSearch} />

        <main>
          <div className="left">
            <TaskForm onAdd={this.addTask} />

            <div className="controls">
              <select
                value={filterStatus}
                onChange={(e) => this.setState({ filterStatus: e.target.value })}
              >
                <option>All</option>
                <option>Open</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              <select
                value={sortDir}
                onChange={(e) => this.setState({ sortDir: e.target.value })}
              >
                <option value="asc">Soonest</option>
                <option value="desc">Latest</option>
              </select>
            </div>

            <TaskList tasks={visibleTasks} onUpdate={this.updateTask} onDelete={this.deleteTask} />

          </div>

          <aside className="right">
            <InsightsPanel insights={insights} />
          </aside>
        </main>
      </div>
    );
  }
}
