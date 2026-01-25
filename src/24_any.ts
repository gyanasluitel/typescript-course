let value: any;

value.message(); // No compile-time error, but may cause a runtime error if value is not an object with a message method

value = "Hello, World!";
console.log(value.length); // No compile-time error, works fine at runtime
console.log(value.toUpperCase()); // No compile-time error, works fine at runtime

value = 42;
console.log(value.toUpperCase()); // No compile-time error, but runtime error: value.toUpperCase is not a function