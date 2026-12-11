// Student dataset
const students = [
  { id: 1, name: "Ananya", course: "BCA", marks: 85 },
  { id: 2, name: "Rahul", course: "BCA", marks: 72 },
  { id: 3, name: "Priya", course: "BBA", marks: 92 },
  { id: 4, name: "Arjun", course: "BCA", marks: 35 },
  { id: 5, name: "Sneha", course: "BBA", marks: 28 },
  { id: 6, name: "Kiran", course: "BCA", marks: 78 },
];

// Arrow function and template literal
const getResult = (marks) => (marks >= 40 ? "Passed" : "Failed");

// Object destructuring and template literals
const createStudentCard = ({ name, course, marks }) => {
  const result = getResult(marks);
  const resultClass = result.toLowerCase();

  return `
        <article class="student-card">
            <h3>${name}</h3>
            <p>Course: ${course}</p>
            <p>Marks: ${marks}</p>
            <span class="result ${resultClass}">${result}</span>
        </article>
    `;
};

// Display student records using map()
const displayStudents = (studentList) => {
  const studentListElement = document.getElementById("student-list");
  const emptyMessage = document.getElementById("empty-message");

  studentListElement.innerHTML = studentList.map(createStudentCard).join("");
  emptyMessage.hidden = studentList.length !== 0;
};

// Calculate statistics using filter() and reduce()
const updateStatistics = () => {
  const totalStudents = students.length;

  const passedStudents = students.filter(({ marks }) => marks >= 40);

  const totalMarks = students.reduce((total, { marks }) => total + marks, 0);

  const averageMarks = totalStudents
    ? (totalMarks / totalStudents).toFixed(1)
    : 0;

  document.getElementById("total-students").textContent = totalStudents;
  document.getElementById("average-marks").textContent = averageMarks;
  document.getElementById("passed-students").textContent =
    passedStudents.length;
};

// Filter and search students
const filterStudents = () => {
  const searchText = document
    .getElementById("search-input")
    .value.trim()
    .toLowerCase();

  const filterValue = document.getElementById("filter-select").value;

  const filteredStudents = students.filter(({ name, marks }) => {
    const matchesName = name.toLowerCase().includes(searchText);
    const matchesResult =
      filterValue === "all" ||
      (filterValue === "passed" && marks >= 40) ||
      (filterValue === "failed" && marks < 40);

    return matchesName && matchesResult;
  });

  displayStudents(filteredStudents);
};

// Array destructuring example
const [firstStudent, secondStudent] = students;

const showWelcomeMessage = () => {
  const welcomeSection = document.querySelector(".welcome-section");

  welcomeSection.insertAdjacentHTML(
    "beforeend",
    `<p>Featured students: ${firstStudent.name} and ${secondStudent.name}</p>`,
  );
};

// Event listeners
document
  .getElementById("search-input")
  .addEventListener("input", filterStudents);
document
  .getElementById("filter-select")
  .addEventListener("change", filterStudents);

// Initialize dashboard
const initializeDashboard = () => {
  updateStatistics();
  displayStudents(students);
  showWelcomeMessage();
};

initializeDashboard();
