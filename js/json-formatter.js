const input = document.getElementById("input");
const output = document.getElementById("output");

const format = document.getElementById("format");
const clear = document.getElementById("clear");
const copy = document.getElementById("copy");

format.addEventListener("click", function () {

    try {
        const text = input.value.trim();

        if (!text) {
            output.textContent = "Please enter JSON.";
            return;
        }

        const json = JSON.parse(text);

        output.textContent = JSON.stringify(json, null, 2);

    } catch {
        output.textContent = "Invalid JSON!";
    }

});

clear.addEventListener("click", function () {

    input.value = "";
    output.textContent = "";
    input.focus();

});

copy.addEventListener("click", function () {

    if (!output.textContent) {
        return;
    }

    navigator.clipboard.writeText(output.textContent);

    copy.textContent = "Copied!";

    setTimeout(function () {
        copy.textContent = "Copy";
    }, 2000);

});

input.addEventListener("keydown", function (event) {
    if (event.ctrlKey && event.key === "Enter") {
        format.click();
    }
})