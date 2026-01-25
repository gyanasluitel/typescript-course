// When you define a function, you can specify the types of its parameters.
// This helps ensure that the function is called with the correct types of arguments.

function greet(name: string) {
    console.log("Hello, " + name + "!");
}

greet("Harry Potter");

// greet(10); // Error: Argument of type 'number' is not assignable to parameter of type 'string'.