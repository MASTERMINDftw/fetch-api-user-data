const container = document.getElementById('user-container');
const reloadBtn = document.getElementById('reload-btn');

// Function to fetch and display data
async function fetchUserData() {
  container.innerHTML = "Loading users...";

  try {
    // Adding a random query parameter to prevent caching
    const response = await fetch(`https://jsonplaceholder.typicode.com/users?timestamp=${new Date().getTime()}`, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const users = await response.json();
    container.innerHTML = ""; // Clear loading text

    users.forEach(user => {
      const userCard = document.createElement('div');
      userCard.className = 'user-card';
      userCard.innerHTML = `
        <h2>${user.name}</h2>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
      `;
      container.appendChild(userCard);
    });

  } catch (error) {
    container.innerHTML = `<p style="color:red;">Error fetching data: ${error.message}</p>`;
    console.error('Error:', error);
  }
}

// Fetch data on page load
fetchUserData();

// Reload button click event
reloadBtn.addEventListener('click', fetchUserData);
