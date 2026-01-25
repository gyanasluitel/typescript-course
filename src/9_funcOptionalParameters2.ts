// In TypeScript, you can define optional parameters in functions by appending a question mark (?) to the parameter name.
// This indicates that the parameter may or may not be provided when the function is called.
function log(message: string, userId?: string) {
    console.log(message, userId);
}

log("User logged in"); // Output: User logged in undefined
log("User logged in", "user123"); // Output: User logged in user123