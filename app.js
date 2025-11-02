async function loadDirectors() {
  try {
    // API'dan ma'lumot olish
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await res.json();

    const six = data.slice(0, 6);

    const directorDivs = document.querySelectorAll(".director");

    six.forEach((item, index) => {
      if (directorDivs[index]) {
        const statusClass = item.completed ? "completed" : "";
        const statusText = item.completed ? "Completed " : "Not completed ";

        directorDivs[index].innerHTML = `
          <h3>User ID: ${item.userId}</h3>
          <p><strong>Task ID:</strong> ${item.id}</p>
          <p>${item.title}</p>
          <span class="status ${statusClass}">${statusText}</span>
        `;
      }
    });
  } catch (error) {
    console.error("Xatolik:", error);
  }
}

loadDirectors();
