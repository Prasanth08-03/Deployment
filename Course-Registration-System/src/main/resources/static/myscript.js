
function showCourses() {
    fetch("https://your-backend.onrender.com/api/courses")
        .then((response) => response.json())
        .then((courses) => {
            const dataTable = document.getElementById("coursetable");

            dataTable.innerHTML = "";

            courses.forEach((course) => {
                const row = `
                    <tr>
                        <td>${course.courseId}</td>
                        <td>${course.courseName}</td>
                        <td>${course.trainer}</td>
                        <td>${course.durationInWeeks}</td>
                    </tr>`;

                dataTable.innerHTML += row;
            });
        })
        .catch((error) => console.error("Error loading courses:", error));
}

function showEnrolledStudents() {
    fetch("http://localhost:8080/Courses/enrolled")
        .then((response) => response.json())
        .then((students) => {
            const dataTable = document.getElementById("enrolledtable");

            dataTable.innerHTML = "";

            students.forEach((student) => {
                const row = `
                    <tr>
                        <td>${student.name}</td>
                        <td>${student.emailId}</td>
                        <td>${student.courseName}</td>
                    </tr>`;

                dataTable.innerHTML += row;
            });
        })
        .catch((error) => console.error("Error loading students:", error));
}
