async function GetAll() {
  try {
    var datas = await fetch("https://jsonplaceholder.typicode.com/comments").then(
      (res) => res.json()
    );

    var tbody = document.querySelector(".table-body");
    var tableRows = "";

    datas.forEach((item) => {
      tableRows += `
        <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td>${item.body}</td>
        </tr>`;
    });
    tbody.innerHTML = tableRows;

  } catch (error) {
    console.error("Error:", error);
  }
}

GetAll();