interface User {
    name: string;
    age: number;
}

const partialUser: Partial<User> = { // All properties are optional now
    name: "Gyanas"
}

console.log(partialUser);