enum Direction {
    Up,
    Down,
    Left,
    Right
}

let move: Direction = Direction.Up;
console.log("Move Direction: " + move); // 0
move = Direction.Left;
console.log("Move Direction: " + move); // 2