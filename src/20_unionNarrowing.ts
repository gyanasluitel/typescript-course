// Narrowing union types with type guards
// Here we check the type of 'id' at runtime to determine its actual type
function printId(id: number | string) {
    if (typeof id === "string") {
        console.log(id.toUpperCase())
    } else {
        console.log(id);
    }
}

printId("abc123");

printId(456);

