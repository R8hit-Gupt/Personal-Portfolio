
// Get HTML elements
const studentForm = document.getElementById("studentForm");

const studentTable = document.getElementById("studentTable");

const searchInput = document.getElementById("searchInput");

const totalStudents = document.getElementById("totalStudents");

const availableRooms = document.getElementById("availableRooms");

const emptyMessage = document.getElementById("emptyMessage");


// Load saved student records
let students = JSON.parse(localStorage.getItem("hostelStudents")) || [];


// Save students in browser storage
function saveStudents() {

    localStorage.setItem("hostelStudents", JSON.stringify(students));

}


// Update dashboard
function updateDashboard() {

    totalStudents.textContent = students.length;

    // Count unique occupied rooms
    const occupiedRooms = new Set(
        students.map(student => student.room.toLowerCase())
    ).size;

    availableRooms.textContent = Math.max(0, 50 - occupiedRooms);

}


// Display students
function displayStudents(studentList = students) {

    studentTable.innerHTML = "";

    emptyMessage.style.display =
        studentList.length === 0 ? "block" : "none";

    studentList.forEach(student => {

        const row = document.createElement("tr");

        // Create table cells safely
        const values = [
            student.id,
            student.name,
            student.course,
            student.room,
            student.gender,
            student.phone
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });


        // Create delete button
        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Remove";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {

            removeStudent(student.id);

        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        studentTable.appendChild(row);

    });

    updateDashboard();

}


// Add new student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("studentName").value.trim();

    const id = document.getElementById("studentId").value.trim();

    const course = document.getElementById("course").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const room = document.getElementById("room").value.trim();

    const gender = document.getElementById("gender").value;


    // Check duplicate student ID
    const duplicate = students.some(student =>
        student.id.toLowerCase() === id.toLowerCase()
    );

    if (duplicate) {

        alert("This Student ID already exists!");

        return;

    }


    // Create student object
    const newStudent = {

        id: id,
        name: name,
        course: course,
        phone: phone,
        room: room,
        gender: gender

    };


    // Add student to array
    students.push(newStudent);


    // Save and update
    saveStudents();

    displayStudents();

    // Clear form
    studentForm.reset();

    alert("Student added successfully!");

});


// Remove student
function removeStudent(studentId) {

    const confirmDelete = confirm(
        "Are you sure you want to remove this student?"
    );

    if (!confirmDelete) {
        return;
    }

    students = students.filter(student =>
        student.id !== studentId
    );

    saveStudents();

    displayStudents();

}


// Search student
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.id.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue) ||
            student.room.toLowerCase().includes(searchValue)
        );

    });

    displayStudents(filteredStudents);

});


// Load saved records when website opens
displayStudents();
