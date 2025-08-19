const menu = document.querySelector(".menu");
const hamBuger = document.querySelector(".hambuger");
const menuOption = document.querySelectorAll(".menu li");

hamBuger.addEventListener("click", () => {
  menu.classList.toggle("active");
});
option.addEventListener("click", () => {
  menuOption.forEach((option) => {
    option.classList.remove("actives");
  });
  option.classList.add('actives')
});
