let value: unknown;

value = "Hello, World!";

if (typeof value === "string") {
    console.log(value.toUpperCase());
}

value = 456;

if (typeof value === "number") {
    console.log(value.toFixed(2));
}