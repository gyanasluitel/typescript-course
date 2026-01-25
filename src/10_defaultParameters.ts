// Default parameters allow you to specify a default value for a parameter in case it is not provided during the function call.

function greet(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

console.log(greet("Ram")); // Output: Hello, Ram!
console.log(greet("Sita", "Good morning")); // Output: Good morning, Sita!