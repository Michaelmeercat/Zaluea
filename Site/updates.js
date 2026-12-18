var updates = [
    {message: "New game: Popstorm! Fly through the sky, pop balloons, upgrade your gear and beat Big Bobbina. Made for phones."},
    {message: "Welcome to the 3rd official release of Andyum!"}
];
var updatespage = document.getElementById("updatespage");
for(let item of updates) {
    let a = document.createElement("updatespage");
    a.className = "updatespage";
    var title = document.createElement("message");
    title.textContent = item.message;
    a.appendChild(title);
    updatespage.appendChild(a);
}
