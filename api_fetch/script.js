const cardContainer = document.getElementById("cardContainer");
const modal = document.getElementById("modal");
const modalData = document.getElementById("modalData");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const closeModal = document.getElementById("closeModal");

let users = [];
let currentPage = 1;
const cardsPerPage = 4;

// FETCH USERS
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => {
    users = data;
    renderCards();
  });

// RENDER CARDS
function renderCards() {
  cardContainer.innerHTML = "";

  const start = (currentPage - 1) * cardsPerPage;
  const end = start + cardsPerPage;
  const paginatedUsers = users.slice(start, end);

  paginatedUsers.forEach(user => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${user.name}</h4>
      <p>${user.email}</p>
    `;

    card.addEventListener("click", () => openModal(user));
    cardContainer.appendChild(card);
  });
}

// PAGINATION
nextBtn.addEventListener("click", () => {
  if (currentPage * cardsPerPage < users.length) {
    currentPage++;
    renderCards();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderCards();
  }
});

// MODAL
function openModal(user) {
  modal.style.display = "flex";
  modalData.innerHTML = `
    <h3>${user.name}</h3>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Phone:</strong> ${user.phone}</p>
    <p><strong>Company:</strong> ${user.company.name}</p>
    <p><strong>City:</strong> ${user.address.city}</p>
  `;
}

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
