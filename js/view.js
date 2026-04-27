function loadStudents() {
  const key = document.getElementById("viewKey").value;
  const table = document.getElementById("studentTable");

  table.innerHTML = "";

  let data = localStorage.getItem(key);

  if (!data) {
    alert("No data found!");
    return;
  }

  data = JSON.parse(data);

  data.forEach(student => {
    const row = `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.phone}</td>
        <td>${student.course}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}