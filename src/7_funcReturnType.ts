// In TypeScript, you can specify the return type of a function to ensure it returns a value of the expected type.
// You usually don't have to explicitly declare the return type, as TypeScript can often infer it.
// Some codebases prefer explicit return types for better readability and maintainability, documentation purposes, prevent accidental changes
function greet(name: string): string {
    return ("Hello, " + name + "!");
}

const greetingMessage = greet("Harry Potter");

console.log(greetingMessage);


// function greet(name: string): number {
//     return ("Hello, " + name + "!");
// } // Error: Type 'string' is not assignable to type 'number'.