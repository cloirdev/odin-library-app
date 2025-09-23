import { Book } from "./Book.js";

const myLibrary = [];
const dialog = document.querySelector("dialog");
const addToLibraryButton = document.querySelector("#add-to-library");
const closeButton = document.querySelector("#cancel");
const addButton = document.querySelector("#add");
const bookForm = document.querySelector("form");

addToLibraryButton.addEventListener("click", () => {
  dialog.showModal();
});

addButton.addEventListener("click", (e) => {
  e.preventDefault();

  const title = document.querySelector("#title").value;
  const author = document.querySelector("#author").value;
  const pages = document.querySelector("#pages").value;
  const read = document.querySelector("#read");

  if (title && author && pages) {
    const newBook = new Book(title, author, pages, read);
    addBookToLibrary(newBook);
    updateBookDisplay();
    bookForm.reset();
    dialog.close();
  }
  console.log("Boton clickado");
});

closeButton.addEventListener("click", (e) => {
  e.preventDefault();
  dialog.close();
});

const book1 = new Book("The Hobbit", "JR Tolkien", 300, false);
const book2 = new Book("The Fellowship", "JR Tolkien", 600, false);
const book3 = new Book("The Two Towers", "JR Tolkien", 600, true);
const book4 = new Book("The Return of the King", "JR Tolkien", 1000, false);

function addBookToLibrary(book) {
  myLibrary.push(book);
}

function updateBookDisplay() {
  const bookContainer =
    document.querySelector("#book-container") || document.createElement("div");
  bookContainer.id = "book-container";
  bookContainer.innerHTML = "";

  myLibrary.forEach((element, index) => {
    let newBook = document.createElement("div");
    newBook.id = "book";
    newBook.innerHTML = `
    <h2>${element._title}</h2>
    <p>${element._author}</p>
    <p>${element._pages}</p>
    <label>Read:
      <input type="checkbox" class="read-checkbox" ${
        element._read ? "checked" : ""
      }/>
    </label> 
    <button id="delete-button">Delete</button>
    `;

    const readCheckbox = newBook.querySelector(".read-checkbox");
    readCheckbox.addEventListener("change", () => book.toggleRead());

    newBook.querySelector("#delete-button").addEventListener("click", () => {
      myLibrary.splice(index, 1);
      updateBookDisplay();
    });

    bookContainer.appendChild(newBook);
  });

  if (!document.querySelector("#book-container")) {
    document.body.appendChild(bookContainer);
  }
}

addBookToLibrary(book1);
addBookToLibrary(book2);
addBookToLibrary(book3);
addBookToLibrary(book4);

updateBookDisplay();
