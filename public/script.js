async function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value;

    if (!task.trim()) {
        alert("Enter a valid task");
        return;
    }

    await fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ task })
    });

    input.value = "";
    loadTasks();
}

async function loadTasks() {
    const res = await fetch("/tasks");
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((t, i) => {
        const li = document.createElement("li");

        li.innerText = `${t.text} (${t.time})`;

        const btn = document.createElement("button");
        btn.innerText = "Delete";

        btn.onclick = async () => {
            await fetch(`/tasks/${i}`, {
                method: "DELETE"
            });
            loadTasks();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

loadTasks();