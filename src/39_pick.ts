interface Person {
    name: string;
    age: number;
    role: string;
}

const pickedUser: Pick<Person, "name" | "age"> = {
    name: "Gyanas",
    age: 50
}

console.log(pickedUser);

// const pickedUser2: Pick<Person, "name" | "role"> = {
//     name: "Rijan",
//     role: "admin",
//     age: 22 // Error: Object literal may only specify known properties, and 'age' does not exist in type 'Pick<Person, "name" | "role">'.
// }

