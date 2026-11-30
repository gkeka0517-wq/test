const STORAGE_KEY = "daily-todos";

const form = document.querySelector("#composer");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#list");
const summary = document.querySelector("#summary");
const today = document.querySelector("#today");

let todos = loadTodos();

today.textContent = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "full",
}).format(new Date());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  todos.unshift({
    id: createId(),
    text,
    done: false,
  });
  input.value = "";
  saveAndRender();
  input.focus();
});

list.addEventListener("change", (event) => {
  const checkbox = event.target.closest('input[type="checkbox"]');
  if (!checkbox) return;

  const todo = todos.find((item) => item.id === checkbox.dataset.id);
  if (!todo) return;

  todo.done = checkbox.checked;
  saveAndRender();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest(".delete");
  if (!button) return;

  todos = todos.filter((item) => item.id !== button.dataset.id);
  saveAndRender();
});

function createId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.text === "string" &&
        typeof item.done === "boolean"
    );
  } catch {
    return [];
  }
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

function render() {
  const remaining = todos.filter((item) => !item.done).length;

  if (todos.length === 0) {
    summary.textContent = "할 일이 없습니다";
    list.innerHTML = '<li class="empty">아직 적힌 일이 없습니다.</li>';
    return;
  }

  summary.textContent =
    remaining === 0
      ? "모두 끝냈습니다"
      : `${todos.length}개 중 ${remaining}개 남음`;

  list.innerHTML = todos
    .map(
      (item) => `
        <li class="item${item.done ? " done" : ""}">
          <label>
            <input type="checkbox" data-id="${item.id}" ${item.done ? "checked" : ""} />
            <span class="text">${escapeHtml(item.text)}</span>
          </label>
          <button type="button" class="delete" data-id="${item.id}">삭제</button>
        </li>
      `
    )
    .join("");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

render();
