// interface ApiResponse {
//     data: any;
//     status: number;
//     isError: boolean;
// }


// const response : ApiResponse = {
//     data: {
//         name: "Gyanas",
//         age: 50
//     },
//     status: 200,
//     isError: false
// }

// But the problem above is that the data is of any type, but we want it to be of specific type


// interface ApiResponse<T> {
//     data: T,
//     status: number,
//     isError: boolean
// }

// const response : ApiResponse<{ name: string; age: number }> = {
//     data: {
//         name: "Gyanas",
//         age: 50
//     },
//     status: 200,
//     isError: false
// }

// Another code contents

// interface UserResponse {
//     name: string;
//     age: number;
// }
 
// const response2 : ApiResponse<UserResponse> = {
//     data: {
//         name: "Gyanas",
//         age: 50
//     },
//     status: 200,
//     isError: false
// }

// type VehicleType = "car" | "truck" | "motorcycle";

// interface VehicleResponse {
//     model: string;
//     year: number;
//     type: VehicleType;
// }

// const vehicleResponse : ApiResponse<VehicleResponse> = {
//     data: {
//         model: "i20",
//         year: 2013,
//         type: "car"
//     },
//     status: 200,
//     isError: false
// }


// Another code contents

// interface ApiResponse<T = {name: string}> {
//     data: T,
//     status: number,
//     isError: boolean
// }

// const defaultResponse : ApiResponse = {
//     data: {
//         name: "Gyanas",
//         age: 50
//     },
//     status: 200,
//     isError: false  
// }


// const responseWithAge: ApiResponse<{ name: string; age: number }> = {
//     data: {
//         name: "Gyanas",
//         age: 50
//     },
//     status: 200,
//     isError: false
// }
