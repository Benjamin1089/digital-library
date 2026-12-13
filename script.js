var library = [];

function Book(author, title, pages, read, notes) {
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;
    this.notes = notes;
    this.id = crypto.randomUUID();
}

function makeNewBook(author, title, pages, read, notes) {
    var newBook = new Book(author, title, pages, read, notes);
    library.push(newBook);
}

makeNewBook("Jimmy", "Jimmytale", "15", "Not Read", "Undertale Ripoff");
console.log(library);
console.log(library[0]);