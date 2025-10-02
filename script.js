document.getElementById("loadUsers").addEventListener("click", fetchUsers);

function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
      const userList = document.getElementById("userList");
      userList.innerHTML = ""; // clear old data

      data.forEach(user => {
        const userCard = document.createElement("div");
        userCard.classList.add("user-card");
        userCard.innerHTML = `
          <h3>${user.name}</h3>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Phone:</strong> ${user.phone}</p>
          <p><strong>Company:</strong> ${user.company.name}</p>
        `;
        userList.appendChild(userCard);
      });
    })
    .catch(error => {
      console.error("Error fetching users:", error);
      document.getElementById("userList").innerHTML = "<p style='color:red;'>Failed to load users.</p>";
    });
}
