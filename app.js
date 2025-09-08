const BASE_URL =
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode == "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode == "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        console.log(`Currency changed in ${select.name}:`, evt.target.value);
        updateFlag(evt.target);
    });
}

const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    console.log("Converting:", amtVal, fromCurr.value, "to", toCurr.value);

    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    console.log("Fetching URL:", URL);

    try {
        let response = await fetch(URL);
        console.log("Fetch status:", response.status);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        let data = await response.json();
        console.log("API Response Data:", data);

        const rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
        console.log("Exchange Rate:", rate);

        const finalAmount = (amtVal * rate).toFixed(2);
        console.log("Final Converted Amount:", finalAmount);

        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    } catch (error) {
        msg.innerText = "Error fetching exchange rate.";
        console.error("Fetch error:", error);
    }
};

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    console.log("Updating flag for", currCode, "->", newSrc);
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    console.log("Button clicked");
    updateExchangeRate();
});

swapBtn.addEventListener("click", () => {
    console.log("Swapping currencies...");
    const temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;

    updateFlag(fromCurr);
    updateFlag(toCurr);
    updateExchangeRate();
});

window.addEventListener("load", () => {
    console.log("Window loaded, updating exchange rate...");
    updateExchangeRate();
});

