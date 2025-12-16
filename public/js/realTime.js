const socket = io();

const form = document.getElementById("productForm");
const list = document.getElementById("productsList");

socket.on("products", products => {
    list.innerHTML = "";

    products.forEach(p => {
        const li = document.createElement("li");
        li.innerHTML = `
    ${p.title} - $${p.price}
    <button data-id="${p.id}">Eliminar</button>
    `;
        list.appendChild(li);
    });
});

form.addEventListener("submit", e => {
    e.preventDefault();
    const product = Object.fromEntries(new FormData(form));
    socket.emit("addProduct", product);
    form.reset();
});

list.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") {
        socket.emit("deleteProduct", e.target.dataset.id);
    }
});
