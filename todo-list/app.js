
const STORAGE_KEY = "todo-list-tasks";

// Восстанавливаем список и проверяем формат сохранённых данных.
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];

    return saved.filter(task =>
      task !== null &&
      typeof task === "object" &&
      typeof task.text === "string" &&
      typeof task.done === "boolean"
    );
  } catch (error) {
    console.warn("Не удалось прочитать сохранённые задачи.", error);
    return [];
  }
}

const tasks = loadTasks();

const list = document.querySelector("ul");
const input = document.querySelector("#task-text");
const addButton = document.querySelector(".task-entry button");

// Сохраняем текущий список в браузере.
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn("Не удалось сохранить задачи.", error);
  }
}

// Создаём строку задачи и обработчики её действий.
function showTask(task) {
  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  checkbox.checked = task.done;

  checkbox.addEventListener("change", function () {
    task.done = checkbox.checked;
    saveTasks();
  });

  label.append(checkbox, " " + task.text);
  item.append(label);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Удалить";

  deleteButton.addEventListener("click", function () {
    const index = tasks.indexOf(task);
    if (index === -1) return;
    tasks.splice(index, 1);
    saveTasks();
    item.remove();
  });

  item.append(deleteButton);
  list.append(item);
}

for (const task of tasks) {
  showTask(task);
}

addButton.addEventListener("click", function () {
  const text = input.value.trim();

  if (text === "") {
    return;
  }

  const task = { text: text, done: false };
  tasks.push(task);
  saveTasks();
  showTask(task);
  input.value = "";
  input.focus();
});

// Enter вызывает тот же обработчик, что и кнопка добавления.
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.isComposing) {
    event.preventDefault();
    addButton.click();
  }
});
