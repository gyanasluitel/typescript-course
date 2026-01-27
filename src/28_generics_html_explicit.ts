// const input = document.querySelector(".input");

// input?.value;


// Updated code:

const input = document.querySelector<HTMLInputElement>(".input");

input?.value;