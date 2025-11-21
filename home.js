// Charger les posts sauvegardés au démarrage
window.onload = function () {
    let savedPosts = JSON.parse(localStorage.getItem("posts")) || [];

    savedPosts.forEach(text => {
        addPostToPage(text);
    });
};

// Fonction pour ajouter un post sur la page
function addPostToPage(text) {
    let post = document.createElement("div");
    post.className = "post";
    post.innerText = text;
    document.getElementById("posts").prepend(post);
}

// Publier un message
document.getElementById("btn").addEventListener("click", function () {
    let texte = document.getElementById("message").value;

    if (texte.trim() === "") return;

    // Ajouter sur la page
    addPostToPage(texte);

    // Sauvegarder dans localStorage
    let savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    savedPosts.unshift(texte);
    localStorage.setItem("posts", JSON.stringify(savedPosts));

    document.getElementById("message").value = "";
});

// Charger le nom de l'utilisateur
let username = localStorage.getItem("username") || "User";

// Afficher le nom
document.getElementById("username").textContent = username;

// Mettre la première lettre dans l'avatar
document.getElementById("avatar").textContent = username.charAt(0).toUpperCase();


// Fonction : ajoute un post avec avatar + texte
function addPostToPage(text) {
    let post = document.createElement("div");
    post.className = "post";

    // Avatar (première lettre du nom)
    let avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = username.charAt(0).toUpperCase();

    // Texte
    let contenido = document.createElement("div");
    contenido.className = "post-text";
    contenido.textContent = text;

    // Assembler
    post.appendChild(avatar);
    post.appendChild(contenido);

    // Ajouter sur la page
    document.getElementById("posts").prepend(post);
}


// Charger les posts sauvegardés
window.onload = function () {
    let saved = JSON.parse(localStorage.getItem("posts")) || [];
    saved.forEach(text => addPostToPage(text));
};


// Publier
document.getElementById("btn").addEventListener("click", function () {
    let texte = document.getElementById("message").value.trim();
    if (texte === "") return;

    addPostToPage(texte);

    // Sauvegarde
    let saved = JSON.parse(localStorage.getItem("posts")) || [];
    saved.unshift(texte);
    localStorage.setItem("posts", JSON.stringify(saved));

    document.getElementById("message").value = "";
});
