// interface ApiResponse<T>{
//     data: T,
//     status: number,
//     isError: boolean,
// }


// const response: ApiResponse<string> = {
//     data: "This is a string response",
//     status: 200,
//     isError: false,
// }

// But let's enforce that the data should be an object with specific properties

interface User {
    name: string;
    age: number;
}

interface ApiResponse<T extends object> {
    data: T,
    status: number,
    isError: boolean,
}

const userResponse: ApiResponse<User> = {
    data: {
        name: "Alice",
        age: 30
    },
    status: 200,
    isError: false,
}

const bookResponse: ApiResponse<{ title: string; pages: number }> = {
    data: {
        title: "TypeScript Handbook",
        pages: 250
    },
    status: 200,
    isError: false,
}

// const stringResponse: ApiResponse<string> = {
//     data: "Another string response",
//     status: 404,
//     isError: true,
// }

