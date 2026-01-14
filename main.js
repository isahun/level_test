
const names = ["Mark", "David", "Anna", "Alan", "Lucia"];
const ul = document.createElement("ul");
const container = document.createElement("main");

function createList (name) {
    const li = document.createElement("li");
    li.textContent = name;
    ul.appendChild(li);
}

names.forEach(createList);
container.appendChild(ul);
document.body.appendChild(container);
