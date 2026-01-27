const map = new Map<string, number>();

map.set("One", 1);
map.set("Two", 2);


const mapStudentIdWithSubjectAndGrade = new Map<number, { subject: string, grade: string} []>();
mapStudentIdWithSubjectAndGrade.set(101, [{ subject: "Math", grade: "A" }, { subject: "Science", grade: "B+" }]);
mapStudentIdWithSubjectAndGrade.set(102, [{ subject: "Math", grade: "B" }, { subject: "Science", grade: "A-" }]);


console.log(mapStudentIdWithSubjectAndGrade);