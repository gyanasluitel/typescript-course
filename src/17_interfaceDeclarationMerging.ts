interface Vehicle {
    name: string;
}

interface Vehicle {
    wheels: number;
}

const myVehicle: Vehicle = {
    name: "Bike",
    wheels: 2
}

console.log("Vehicle Name: " + myVehicle.name);
console.log("Number of Wheels: " + myVehicle.wheels);