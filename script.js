class Book {
    constructor(title, author, year, isbn) {
        Object.assign(this, { title, author, year, isbn, isAvailable: true });
    }
}

class Library {
    constructor() { this.books = []; }
    addBook(book) { this.books.push(book); }
    removeBook(isbn) { this.books = this.books.filter(b => b.isbn !== isbn); }
    findBookByTitle(title) { return this.books.filter(b => b.title.toLowerCase().includes(title.toLowerCase())); }
    listAvailableBooks() { return this.books.filter(b => b.isAvailable); }
    borrowBook(isbn) {
        const b = this.books.find(b => b.isbn === isbn && b.isAvailable);
        return b ? (b.isAvailable = false, true) : false;
    }
    returnBook(isbn) {
        const b = this.books.find(b => b.isbn === isbn && !b.isAvailable);
        return b ? (b.isAvailable = true, true) : false;
    }
}

// Example usage:
const library = new Library();
library.addBook(new Book("The Hobbit", "J.R.R. Tolkien", 1937, "978-0547928227"));
library.addBook(new Book("1984", "George Orwell", 1949, "978-0451524935"));
