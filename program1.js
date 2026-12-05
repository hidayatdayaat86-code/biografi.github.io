const navmenu = document.querySelector(".nav-menu");
const menu = document.querySelector("#menu");

menu.onclick = () => {
  navmenu.classList.toggle("active");
};

document.addEventListener("click", function (event) {
  if (!navmenu.contains(event.target) && !menu.contains(event.target)) {
    navmenu.classList.remove("active");
  }
});

function tampilkanSection(idTujuan) {
  const semuaSection = document.querySelectorAll("section");
  semuaSection.forEach((sec) => {
    sec.classList.add("sembunyi");
  });

  const target = document.getElementById(idTujuan);
  if (target) {
    target.classList.remove("sembunyi");
  }
}

function tampilkanUtama() {
  document.getElementById("home").classList.remove("sembunyi");
  document.getElementById("about").classList.remove("sembunyi");
  document.getElementById("contact").classList.remove("sembunyi");
  document.getElementById("data").classList.add("sembunyi");
}
