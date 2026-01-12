const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const income = document.querySelector("#income");
    const amount = parseInt(income.value);

    const result = document.querySelector("h2");

    let tax = 0;

    if (amount <= 1200000) {
        tax = 0;
    }
    else if (amount <= 1600000) {
        tax = (amount - 1200000) * 0.15;
    }
    else if (amount <= 2000000) {
        tax = (amount - 1200000) * 0.20 + 60000;
    }
    else if (amount <= 2400000) {
        tax = (amount - 2000000) * 0.25 + 60000 + 80000;
    }
    else {
        tax = (amount - 2400000) * 0.30 + 60000 + 80000 + 100000;
    }
    
    result.textContent = `Total Tax: ${tax}`;

    form.reset();
});


