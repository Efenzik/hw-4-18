import { BASE_URL } from "./cfg.js";

const studentsTableBody = document.querySelector("#students-table tbody");
const getStudentsBtn = document.getElementById("get-students-btn");
const addStudentForm = document.getElementById("add-student-form");

function getStudents() {
  fetch(BASE_URL)
    .then((res) => (res.ok ? res.json() : Promise.reject("error")))
    .then((students) => renderStudents(students))
    .catch((err) => console.error(err));
}

function renderStudents(students) {
  studentsTableBody.innerHTML = "";
  students.forEach((student) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>${student.skills.join(", ")}</td>
      <td>${student.email}</td>
      <td>${student.isEnrolled ? "writed" : "no"}</td>
      <td>
        <button data-id="${student.id}" class="update-btn">upd</button>
        <button data-id="${student.id}" class="delete-btn">del</button>
      </td>
    `;
    studentsTableBody.appendChild(tr);
  });
}

function addStudent(e) {
  e.preventDefault();
  const newStudent = {
    name: name.value,
    age: +age.value,
    course: course.value,
    skills: skills.value.split(","),
    email: email.value,
    isEnrolled: isEnrolled.checked,
  };

  fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newStudent),
  })
    .then((res) => (res.ok ? res.json() : Promise.reject("error")))
    .then(() => {
      getStudents();
      addStudentForm.reset();
    })
    .catch((err) => console.error(err));
}

function updateStudent(id) {
  const newName = prompt("new name - ");
  if (!newName) return;

  fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: newName }),
  })
    .then((res) => (res.ok ? res.json() : Promise.reject("error")))
    .then(() => getStudents())
    .catch((err) => console.error(err));
}

function deleteStudent(id) {
  fetch(`${BASE_URL}/${id}`, { method: "DELETE" })
    .then((res) => (res.ok ? getStudents() : Promise.reject("error")))
    .catch((err) => console.error(err));
}

studentsTableBody.addEventListener("click", (e) => {
  const id = e.target.dataset.id;

  if (e.target.classList.contains("update-btn")) updateStudent(id);
  if (e.target.classList.contains("delete-btn")) deleteStudent(id);
});
getStudentsBtn.addEventListener("click", getStudents);
addStudentForm.addEventListener("submit", addStudent);
