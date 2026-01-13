const BASE_URL = "https://api.exchangerate-api.com/v4/latest";

// Select elements
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") {
      option.selected = true;
    }
    if (select.name === "to" && currCode === "INR") {
      option.selected = true;
    }

    select.append(option);
  }

  select.addEventListener("change", (e) => updateFlag(e.target));
}

// Update flag
const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
};

// Convert currency
btn.addEventListener("click", async (e) => {
  e.preventDefault();

  const amountInput = document.querySelector(".amount input");
  let amount = amountInput.value;

  if (amount === "" || amount <= 0) {
    amount = 1;
    amountInput.value = "1";
  }

  const fromCurrency = document.querySelector(".from select").value;
  const toCurrency = document.querySelector(".to select").value;

  try {
    msg.innerText = "Converting...";

    const response = await fetch(`${BASE_URL}/${fromCurrency}`);
    const data = await response.json();

    const rate = data.rates[toCurrency];
    const finalAmount = (amount * rate).toFixed(2);

    msg.innerText = `${amount} ${fromCurrency} = ${finalAmount} ${toCurrency}`;
  } catch (error) {
    msg.innerText = "Error fetching exchange rates. Try again.";
  }
});
