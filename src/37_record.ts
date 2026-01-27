type VehicleType = "car" | "bike";

interface VehicleData {
    name: string;
    type: VehicleType;
}

type User = "Rijan" | "Umesh";

const vehicles: Record<User, VehicleData> = {
    Rijan: {
        name: "i20",
        type: "car"
    },
    Umesh: {
        name: "Honda",
        type: "bike"
    }
}


console.log(vehicles);


vehicles.Rijan.name = "Swift"; // Valid
// vehicles.Umesh.type = "truck"; // Error: Type '"truck"' is not assignable to type 'VehicleType'.