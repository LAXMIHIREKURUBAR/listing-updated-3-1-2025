// baner images js 

// Get elements
const enquiryBtn = document.getElementById("enquiryBtn");
const enquiryPopup = document.getElementById("enquiryPopup");
const closePopup = document.getElementById("closePopup");

// Show the popup
enquiryBtn.addEventListener("click", (e) => {
  e.preventDefault(); // Prevent default link behavior
  enquiryPopup.style.display = "block";
});

// Close the popup
closePopup.addEventListener("click", () => {
  enquiryPopup.style.display = "none";
});

// Close the popup when clicking outside the content
window.addEventListener("click", (e) => {
  if (e.target === enquiryPopup) {
    enquiryPopup.style.display = "none";
  }
});

function handleCategoryChange() {
  const category = document.getElementById("category").value;
  const filterContainer = document.getElementById("boarding-filters");

  if (category === "boarding-school") {
    filterContainer.style.display = "block";
  } else {
    filterContainer.style.display = "none";
  }
}
