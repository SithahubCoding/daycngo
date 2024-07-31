//  script for header scroll action
window.addEventListener("scroll", function () {
    var header = document.querySelector("header");
    header.classList.toggle("shadow-sm", window.scrollY > 0);
    header.classList.toggle("bg-white", window.scrollY > 0);
    header.classList.toggle("position-fixed", window.scrollY > 0);
})

//  script for header modal
const myModal = new bootstrap.Modal(
    document.getElementById("searchModal"),
    options,
);