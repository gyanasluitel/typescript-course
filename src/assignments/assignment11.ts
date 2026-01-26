// The function currently assumes that the input value is of "any" type
// Update the function so that the input value is of "unknown" type
// Use type checking to safely call toUpperCase method

function parse(value: any) {
    return value.toUpperCase();
}