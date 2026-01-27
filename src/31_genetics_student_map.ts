interface StudentAndGradeInfo {
    studentId: number;
    subject: string;
    grade: string;
}

const studentAndGradeInfo : StudentAndGradeInfo[] = [
    {
        studentId: 101,
        subject: "Math",
        grade: "A"
    },
    {
        studentId: 102,
        subject: "Science",
        grade: "B+"
    },
    {
        studentId: 101,
        subject: "Science",
        grade: "A-"
    },
    {
        studentId: 102,
        subject: "Math",
        grade: "B"
    },
    {
        studentId: 103,
        subject: "Science",
        grade: "A"
    }
];


// Get unique subjects from the data
const uniqueSubjects = Array.from(new Set(studentAndGradeInfo.map(info => info.subject)));

// Group records by studentId for table rows
// Each row will have: { studentId, subject1: grade, subject2: grade, ... }
const tableRows: Array<{ [key: string]: string | number }> = [];

// Create a map to group grades by studentId
const studentMap: { [studentId: number]: { [subject: string]: [grade: string] } } = {};

// Fill the map with grades for each subject per student

studentAndGradeInfo.forEach(info => {
    if (!studentMap[info.studentId]) {
        studentMap[info.studentId] = {};
    }
    // At this point, studentMap[info.studentId] is always defined
    (studentMap[info.studentId] as { [subject: string]: [grade: string] })[info.subject] = [info.grade];
});

// Build the table rows using the grouped data
for (const studentId in studentMap) {
    const row: { [key: string]: string | number } = { studentId: Number(studentId) };
    uniqueSubjects.forEach(subject => {
        // Add grade for each subject, or empty string if not present
        row[subject] = studentMap[studentId]?.[subject]?.[0] || "";
    });
    tableRows.push(row);
}

// Output the grouped table rows
console.log(tableRows);