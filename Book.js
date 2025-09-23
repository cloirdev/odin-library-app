export class Book {
  constructor(title, author, pages, read) {
    this._id = crypto.randomUUID();
    this._title = title;
    this._author = author;
    this._pages = pages;
    this._read = read;
  }

  info() {
    return `The book named ${this.title} was written by ${this.author} and has ${this.pages}.`;
  }

  toggleRead() {
    this._read = !this._read;
  }
}
