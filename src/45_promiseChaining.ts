const promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("First promise resolved");
    }, 1000);
});

promise1.then((message) => {
    console.log(message);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Second promise resolved");
        }, 1000);
    });
}).then((message) => {
    console.log(message);
}).catch((error) => {
    console.error(error);
});