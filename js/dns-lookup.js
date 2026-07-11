const domain = document.getElementById("domain");
const lookup = document.getElementById("lookup");
const clear = document.getElementById("clear");
const result = document.getElementById("result");

clear.addEventListener("click", function () {
    domain.value = "";
    clear.domain = "";
    domain.focus();

});
lookup.addEventListener("click", async function () {
    try {
        const name = domain.value;
        if (name === "") {
            result.textContent = "Please Enter a Domain."
            return;
        };
        const response = await fetch(
            `https://dns.google/resolve?name=${name}`
        );
        const data = await response.json();
        if (!data.Answer) {
            result.textContent = "No DNS records Found.";
            return;
        }
        const record = data.Answer[0];
        let type = "Unknown";
        if (record.type === 1) {
            type = "A Record";
        };
        result.textContent =
            `Domain: ${record.name}
        IP Address ${record.data}
        TTL: ${record.TTL}
        Type: ${type}
        `
    } catch {
        result.textContent = "Domain not Found.";
    }
});