enum Role {
    Admin = "admin",
    Student = "student"
}

let userRole: Role;
userRole = Role.Admin;
console.log("User Role: " + userRole); // "admin"

userRole = Role.Student;
console.log("User Role: " + userRole); // "student"

// userRole = "guest"; // This will cause a TypeScript error