type Direction = "up" | "down" | "left" | "right";

function move(direction: Direction) {
    console.log("Moving " + direction);
}

move("up");
move("down");
// move("forward"); // This will cause a TypeScript error