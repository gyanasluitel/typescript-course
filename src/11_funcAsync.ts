async function getNumber (): Promise<number> {
    return 42;
}

getNumber().then((num) => {
    console.log("The number is:", num);
});

async function getString (): Promise<string> {
    return "Hello, TypeScript!";
}

getString().then((str) => {
    console.log("The string is:", str);
});