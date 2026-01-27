interface Book {
    title: string;
    pages: number;
}

const bookOne: Readonly<Book> = {
    title: "Physics",
    pages: 250
}

console.log(bookOne);

// bookOne.title = "Chemistry"; // Error: Cannot assign to 'title' because it is a read-only property.