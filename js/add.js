
document.getElementById("addstudent").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent form reload

    // Get values from inputs
    const key = document.getElementById("stkey").value;
    const id = document.getElementById("stdid").value;
    const name = document.getElementById("stdname").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const course = document.getElementById("course").value;

    // Create student object
    const student = {
        id: id,
        name: name,
        email: email,
        phone: phone,
        course: course
    };

    // Check if data already exists in localStorage
    let existingData = localStorage.getItem(key);

    if (existingData) {
        // Convert existing data to array
        let students = JSON.parse(existingData);

        // Append new student
        students.push(student);

        // Save back to localStorage
        localStorage.setItem(key, JSON.stringify(students));
    } else {
        // Create new array with first student
        let students = [student];
        localStorage.setItem(key, JSON.stringify(students));
    }

    // Clear form fields
    document.getElementById("addstudent").reset();

    // Optional: success message
    alert("Student added successfully!");
});
