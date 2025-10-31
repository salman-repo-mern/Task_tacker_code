import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import { v4 as uuidv4 } from "uuid";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const init = async () => {
    const db = await open({
        filename: "./db.sqlite",
        driver: sqlite3.Database,
    });

    await db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      priority TEXT,
      due_date TEXT,
      status TEXT DEFAULT 'Pending'
    )
  `);


    // ✅ POST — add task
    app.post("/tasks", async (req, res) => {
        const { title, description, priority, dueDate, status } = req.body;

        if (!title) return res.status(400).json({ error: "Title required" });

        const id = uuidv4();
        await db.run(
            `INSERT INTO tasks(id, title, description, priority, due_date, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
            [id, title, description, priority, dueDate, status]
        );

        return res.json({ success: true, id });
    });

    // ✅ GET — list tasks (with status & priority filters)
    app.get("/tasks", async (req, res) => {
        const { status, priority } = req.query;

        let query = `SELECT * FROM tasks WHERE 1=1`;
        const params = [];

        if (status && status !== "All") {
            query += ` AND status = ?`;
            params.push(status);
        }

        if (priority && priority !== "All") {
            query += ` AND priority = ?`;
            params.push(priority);
        }

        const rows = await db.all(query, params);
        res.json(rows);
    });

    // ✅ PATCH — update priority or status
    app.patch("/tasks/:id", async (req, res) => {
        const { id } = req.params;
        const { title, description, priority, dueDate, status } = req.body;

        await db.run(
            `UPDATE tasks SET
            title = IFNULL(?, title),
            description = IFNULL(?, description),
            priority = IFNULL(?, priority),
            due_date = IFNULL(?, due_date),
            status = IFNULL(?, status)
        WHERE id = ?`,
            [title, description, priority, dueDate, status, id]
        );

        res.json({ success: true });
    });

    app.delete("/tasks/:id", async (req, res) => {
        const { id } = req.params;
        await db.run(`DELETE FROM tasks WHERE id = ?`, [id]);
        res.json({ success: true });
    });

    // ✅ GET — insights analytics
    app.get("/insights", async (req, res) => {
        const total = await db.get(`SELECT COUNT(*) as c FROM tasks`);
        const soon = await db.get(
            `SELECT COUNT(*) as c FROM tasks
       WHERE status != 'Completed'
       AND julianday(due_date) - julianday('now') BETWEEN 0 AND 3`
        );
        const byPriority = await db.all(
            `SELECT priority, COUNT(*) as c FROM tasks GROUP BY priority`
        );

        res.json({
            total: total.c,
            dueSoon: soon.c,
            byPriority: Object.fromEntries(byPriority.map(i => [i.priority, i.c])),
            summary: `You have ${total.c} tasks, ${soon.c} due soon.`,
        });
    });

    app.listen(4000, () => {
        console.log("API running on http://localhost:4000");
    });
};

init();
