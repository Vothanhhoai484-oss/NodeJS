let tasks = [
    { id: 1, title: 'Hoc Node.js', completed: false },
    { id: 2, title: 'Hoc Express Framework', completed: true },
    { id: 3, title: 'Thuc hanh MVC', completed: false }
];

let nextId = 4;

module.exports = {
    getAll() {
        return tasks;
    },

    add(title) {
        tasks.push({
            id: nextId++,
            title: title.trim(),
            completed: false
        });
    },

    toggle(id) {
        const task = tasks.find(t => t.id === Number(id));

        if (!task) return false;

        task.completed = !task.completed;
        return true;
    },

    delete(id) {
        const index = tasks.findIndex(t => t.id === Number(id));

        if (index === -1) return false;

        tasks.splice(index, 1);
        return true;
    }
};