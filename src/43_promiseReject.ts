const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("Promise rejected!");
    }, 2000);
});

myPromise.then((message) => {
    console.log(message);
}).catch((error) => {
    console.error(error);
});