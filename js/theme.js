const button = document.getElementById("theme");

// Check saved theme when page loads
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// Change theme when button clicked
if (button) {
    button.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }

    });
}