const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let tasks = [];

app.post("/tasks", (req, res) => {
    const task = req.body.task;

    if (!task || task.trim() === "") {
        return res.status(400).json({ message: "Task cannot be empty" });
    }

    tasks.push({
        text: task,
        time: new Date().toLocaleString()
    });

    res.json({ message: "Task added" });
});

app.get("/tasks", (req, res) => {
    res.json(tasks);
});


app.delete("/tasks/:index", (req, res) => {
    const index = req.params.index;
    tasks.splice(index, 1);
    res.json({ message: "Task deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});