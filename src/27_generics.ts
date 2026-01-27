// const getFirstElementOfTheArray = (arr: number[]) => {
//     return arr[0];
// }

// const numbers = [100, 45, 67, 8]; // This is an array of numbers
// const firstNumber = getFirstElementOfTheArray(numbers); // This works fine because we are passing an array of numbers. Return type is number

// console.log(firstNumber);


// const strings = ['Hello', 'World', 'TypeScript'];
// // const firstString = getFirstElementOfTheArray(strings); // Error because we cannot assign string array to number array parameter

// // Question, should we write separate functions for different data types?

// const getFirstElementOfArrayString = (arr: string[]) => {
//     return arr[0];
// }

// const firstStringWorking = getFirstElementOfArrayString(strings);
// console.log(firstStringWorking);



// const getFirstElement = (arr: (string | number) []) => {
//     return arr[0];
// }

// const newNumbers = [10, 20, 30];
// const newStrings = ['A', 'B', 'C'];

// const firstNum = getFirstElement(newNumbers); // Return type is string | number. But we know it will be number here because we passed number array
// const firstStr = getFirstElement(newStrings); // Return type is string | number. But we know it will be string here because we passed string array

// console.log(firstNum);
// console.log(firstStr);

// function getFirstElement<T>(arr: T[]) {
//     return arr[0];
// }

const getFirstElement = <T>(arr: T[]) => {
    return arr[0];
}

const numbers = [100, 45, 67, 8]; // This is an array of numbers
const firstNumber = getFirstElement<number>(numbers);

console.log(firstNumber);


const strings = ['Hello', 'World', 'TypeScript'];
const firstString = getFirstElement<string>(strings);

console.log(firstString);