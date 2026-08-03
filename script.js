function addStudent() {

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    if (name === "" || course === "") {
        alert("Please enter all details");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = course;
    row.insertCell(2).innerHTML =
        "<button onclick='deleteStudent(this)'>Delete</button>";

    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
}

function deleteStudent(button) {
    button.parentElement.parentElement.remove();
}