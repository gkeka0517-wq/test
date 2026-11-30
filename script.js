const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

const fields = [
  { id: "name", errorId: "name-error", valid: (value) => value.trim().length > 0 },
  {
    id: "email",
    errorId: "email-error",
    valid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
  },
  {
    id: "message",
    errorId: "message-error",
    valid: (value) => value.trim().length > 0,
  },
];

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector(".menu-toggle-label").textContent = open ? "닫기" : "메뉴";
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalid = null;
  let allValid = true;

  fields.forEach(({ id, errorId, valid }) => {
    const input = document.querySelector(`#${id}`);
    const error = document.querySelector(`#${errorId}`);
    const ok = valid(input.value);
    input.closest(".field").classList.toggle("is-invalid", !ok);
    error.hidden = ok;
    if (!ok) {
      allValid = false;
      firstInvalid ??= input;
    }
  });

  if (!allValid) {
    status.textContent = "";
    status.classList.remove("is-success");
    firstInvalid.focus();
    return;
  }

  form.reset();
  status.textContent =
    "입력을 확인했습니다. 이 페이지에는 메일 서버가 연결되어 있지 않습니다.";
  status.classList.add("is-success");
});

function closeMenu() {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.querySelector(".menu-toggle-label").textContent = "메뉴";
}
