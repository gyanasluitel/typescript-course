type Vehicle = {
    name: string;
}

type Car = Vehicle & {
    wheels: number;
}

const myCar: Car = {
    name: "Toyota",
    wheels: 4
};

console.log("Vehicle Name: " + myCar.name);
console.log("Number of Wheels: " + myCar.wheels);
