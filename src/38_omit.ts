interface Person {
    name: string;
    age: number;
    role: string;
}

const omitRoleUser: Omit<Person, "role"> = { // role property is omitted
    name: "Umesh",
    age: 16
}

console.log(omitRoleUser);