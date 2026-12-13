let library = [];
const container = document.querySelector(".container");
const startButton = document.querySelector(".add");

function Book(author, title, pages, read, notes) {
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;
    this.notes = notes;
    this.id = crypto.randomUUID();
}

function makeNewBook(author, title, pages, read, notes) {
    let newBook = new Book(author, title, pages, read, notes);
    library.push(newBook);
}

function displayLibrary() {
    for(let i=0; i<library.length; i++) {
        console.log("LOOPED BOOK");
        let card = document.createElement("div");
        let title = document.createElement("p")
        title.textContent = `${library[i].title}`;
        let author = document.createElement("p");
        author.textContent = `by ${library[i].author}`;
        let pages = document.createElement("p");
        pages.textContent = `${library[i].pages} pages long`;
        let read = document.createElement("p");
        read.textContent = `${library[i].read}`;
        let notes = document.createElement("p");
        notes.textContent = `${library[i].notes}`;
        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(pages);
        card.appendChild(read);
        card.appendChild(notes);
        card.classList.add("card");
        console.log(container);
        container.appendChild(card);
    }
}

startButton.addEventListener("click", function() {
    let form = document.querySelector("form");
    form.classList.add("visible");
});

//Test cases
makeNewBook("Jimmy", "Jimmytale", "15", "Not Read", "Undertale Ripoff");
makeNewBook("Toby", "Undertale", "600", "Not Read", "A Video Game");
makeNewBook("Mojang", "Minecraft", "9999999", "Read", "Endless Possibilities");
displayLibrary();