console.log("telugu aniverse loaded");

const searchInput = document.querySelector(".search input");

searchInput.addEventListener("input", () => {
  // For now just log, later you can filter cards
  console.log("Searching for:", searchInput.value);
});
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    alert("Opening anime details...");
  });
});