let library = [];
const container = document.querySelector(".container");
const startButton = document.querySelector(".add");
const submitButton = document.querySelector(".submit");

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
    container.replaceChildren();
    for(let i=0; i<library.length; i++) {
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

        let changeRead = document.createElement("button");
        changeRead.classList.add("changeButton");
        changeRead.textContent = "Change Read Status";
        changeRead.setAttribute("data-id", `${library[i].id}`);

        changeRead.addEventListener("click", function() {
            for(let i=0; i<library.length; i++) {
                if(library[i].id == changeRead.dataset.id) {
                    if(library[i].read == "Read") {
                        library[i].read = "Not Read";
                    } else {
                        library[i].read = "Read";
                    }
                }
            }
            displayLibrary();
        });

        let remove = document.createElement("button");
        remove.textContent = "Delete Book";
        remove.classList.add("deleteButton");
        remove.setAttribute("data-id", `${library[i].id}`);

        remove.addEventListener("click", function() {
            for(let i=0; i<library.length; i++) {
                if(library[i].id == remove.dataset.id) {
                    container.removeChild(remove.parentElement);
                    library.splice(i, 1);
                }
            }
        });

        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(pages);
        card.appendChild(read);
        card.appendChild(notes);
        card.appendChild(changeRead);
        card.appendChild(remove);
        card.classList.add("card");
        container.appendChild(card);
    }
}

startButton.addEventListener("click", function() {
    let form = document.querySelector("form");
    form.classList.add("visible");
});

submitButton.addEventListener("click", function() {
    event.preventDefault();
    let title = document.getElementById("titleInput").value;
    let author = document.getElementById("authorInput").value;
    let page = document.getElementById("pagesInput").value;
    let read = document.querySelector('input[name="hasRead"]:checked').id;
    let notes = document.getElementById("notesInput").value;
    makeNewBook(author, title, page, read, notes);
    displayLibrary();
    let form = document.querySelector("form");
    form.classList.remove("visible");
});

//Test cases
makeNewBook("Jimmy", "Jimmytale", "15", "Not Read", "Undertale Ripoff");
makeNewBook("Toby", "Undertale", "600", "Not Read", "A Video Game");
makeNewBook("Mojang", "Minecraft", "9999999", "Read", "Endless Possibilities");
displayLibrary();