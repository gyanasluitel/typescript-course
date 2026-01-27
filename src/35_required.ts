interface User {
    name: string;
    age: number;
    role?: string;
}

const requiredUser : Required<User> = { // All properties are required now
    name: "Gyanas",
    age: 50,
    role: "student"
}

console.log(requiredUser);