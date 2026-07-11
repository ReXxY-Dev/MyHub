const portInput = document.getElementById("port-input");
const checkButton = document.getElementById("check-port");
const result = document.getElementById("result");


const ports = [
    {
        port: 22,
        name: "SSH",
        description: "Remote Server Access"
    },
    {
        port: 80,
        name: "HTTP",
        description: "Website Traffic"

    },
    {
        port: 443,
        name: "HTTPS",
        description: "Secure website traffic"
    },
    {
        port: 3306,
        name: "MySQL",
        description: "Database server"
    }
];

checkButton.addEventListener("click", function () {
    const number = Number(portInput.value);
    const found = ports.find(function (item) {
        return item.port === number;
    });
    if (found) {

        result.innerHTML = `
            <h2>${found.name}</h2>
            <p>Port: ${found.port}</p>
            <p>${found.description}</p>
`
    } else {

        result.textContent = "Port not found";

    }
});