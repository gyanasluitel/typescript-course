interface User {
    name: string;
    age: number;
    isTeacher?: boolean;
}

const printUser = (user: User) => {
    console.log("My name is " + user.name);

    console.log("I am " + user.age + " years old");

    console.log("I am a " + (user.isTeacher ? "teacher" : "student"));
}

printUser({ name: "Gyanas", age: 50, isTeacher: true });