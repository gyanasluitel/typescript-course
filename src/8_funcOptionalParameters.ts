function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }

    return `Hello, ${name}!`;
}

console.log(greet("Ram")); // Output: Hello, Ram!
console.log(greet("Sita", "Good morning")); // Output: Good morning, Sita!