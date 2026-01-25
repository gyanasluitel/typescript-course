// Function that takes an object with specific properties as an argument
const printUser = (user: { name: string; age: number, isTeacher?: boolean}) => {
    console.log("My name is " + user.name);

    console.log("I am " + user.age + " years old");

    console.log("I am a " + (user.isTeacher ? "teacher" : "student"));
}

printUser({ name: "Gyanas", age: 50});