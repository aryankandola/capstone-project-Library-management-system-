const API = "http://localhost:5000/api/books";

let token = localStorage.getItem("token") || "";

// AUTO LOGIN
if (token) {
    showApp();
}

// REGISTER
async function register() {
    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    alert(data.message || "Registered successfully!");
}

// LOGIN
async function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.token) {
        token = data.token;
        localStorage.setItem("token", token);
        showApp();
    } else {
        alert(data.message || "Login failed");
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("token");
    location.reload();
}

// SHOW APP UI
function showApp() {
    document.getElementById("authSection").style.display = "none";
    document.getElementById("appSection").style.display = "block";
    loadBooks();
}

// LOAD BOOKS (with Pokémon UI)
async function loadBooks() {
    const res = await fetch(API);
    const books = await res.json();

    const list = document.getElementById("bookList");
    list.innerHTML = "";

    books.forEach(book => {

        const div = document.createElement("div");
        div.className = "book-card";

        // Random Pokémon image
        const pokemonId = Math.floor(Math.random() * 100) + 1;
        const img = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

        div.innerHTML = `
            <img src="${img}" alt="pokemon">
            
            <div class="book-info">
                <strong>${book.title}</strong><br>
                <small>${book.author}</small><br>
                ${book.issued ? "📕 Issued" : "📗 Available"}
            </div>

            <div>
                <button onclick="deleteBook('${book._id}')">❌</button>
                <button onclick="issueBook('${book._id}')">📥</button>
            </div>
        `;

        list.appendChild(div);
    });
}

// ADD BOOK
async function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;

    if (!title || !author) {
        alert("Please fill all fields");
        return;
    }

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },
        body: JSON.stringify({ title, author })
    });

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";

    loadBooks();
}

// DELETE BOOK
async function deleteBook(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": token
        }
    });

    loadBooks();
}

// ISSUE BOOK
async function issueBook(id) {
    await fetch(`${API}/issue/${id}`, {
        method: "PUT",
        headers: {
            "Authorization": token
        }
    });

    loadBooks();
}