
const students = [
    { name: 'Ali', marks: [70, 80, 90] },
    { name: 'Sara', marks: [85, 95, 100] },
    { name: 'Ahmed', marks: [50, 60, 70] }
];

function calculateAverageMarks(students) {
    const above80 = [];

    for (const student of students) {
        const marks = student.marks;
        const sum = marks.reduce((acc, mark) => acc + mark, 0);
        const average = sum / marks.length;

        if (average > 80) {
            above80.push(student.name);
        }
    }

    return above80;
}

const result = calculateAverageMarks(students);
console.log(result);

