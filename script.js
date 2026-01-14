const search = document.getElementById("search");
const items = document.querySelectorAll("#list li");

search.addEventListener("keyup", () => {
  const value = search.value.toLowerCase();

  items.forEach(item => {
    if (item.innerText.toLowerCase().includes(value)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});
