// each card is {id, text, col}. i keep them all in one array and save to localStorage.
let cards = JSON.parse(localStorage.getItem("kanban") || "[]");

function save() {
  localStorage.setItem("kanban", JSON.stringify(cards));
}

function render() {
  // clear all three columns first
  ["todo", "doing", "done"].forEach((c) => (document.getElementById(c).innerHTML = ""));

  cards.forEach((card) => {
    const el = document.createElement("div");
    el.className = "card";
    el.draggable = true;
    el.dataset.id = card.id;
    el.innerHTML = `<span>${card.text}</span><span class="x">✕</span>`;

    // delete on x click
    el.querySelector(".x").onclick = () => {
      cards = cards.filter((c) => c.id !== card.id);
      save();
      render();
    };

    // drag events
    el.addEventListener("dragstart", () => el.classList.add("dragging"));
    el.addEventListener("dragend", () => el.classList.remove("dragging"));

    document.getElementById(card.col).appendChild(el);
  });
}

function addCard() {
  const input = document.getElementById("newCard");
  const text = input.value.trim();
  if (!text) return;
  cards.push({ id: Date.now(), text, col: "todo" });
  input.value = "";
  save();
  render();
}

// let each column accept dropped cards
document.querySelectorAll(".column").forEach((col) => {
  col.addEventListener("dragover", (e) => {
    e.preventDefault(); // needed so drop works
    col.classList.add("over");
  });
  col.addEventListener("dragleave", () => col.classList.remove("over"));
  col.addEventListener("drop", (e) => {
    e.preventDefault();
    col.classList.remove("over");
    const dragging = document.querySelector(".dragging");
    const id = Number(dragging.dataset.id);
    // move that card to this column
    const card = cards.find((c) => c.id === id);
    card.col = col.dataset.col;
    save();
    render();
  });
});

render();
