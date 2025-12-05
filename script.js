function validateISBN() {
    const isbn = document.getElementById("isbnInput").value.replace(/-/g, "").trim();
    const result = document.getElementById("result");

    if (isbn === "") {
        result.textContent = "ISBN tidak boleh kosong!";
        result.style.color = "red";
        return;
    }

    if (isValidISBN10(isbn)) {
        result.textContent = "ISBN-10 VALID";
        result.style.color = "green";
    } else if (isValidISBN13(isbn)) {
        result.textContent = "ISBN-13 VALID";
        result.style.color = "green";
    } else {
        result.textContent = "ISBN TIDAK VALID";
        result.style.color = "red";
    }
}

function isValidISBN10(isbn) {
    if (!/^\d{9}[\dXx]$/.test(isbn)) return false;

    let sum = 0;

    for (let i = 0; i < 10; i++) {
        const char = isbn[i];
        const value = (char.toUpperCase() === "X") ? 10 : parseInt(char);
        sum += value * (10 - i);
    }

    return sum % 11 === 0;
}

function isValidISBN13(isbn) {
    if (!/^\d{13}$/.test(isbn)) return false;

    let sum = 0;

    for (let i = 0; i < 13; i++) {
        const num = parseInt(isbn[i]);
        sum += (i % 2 === 0) ? num : num * 3;
    }

    return sum % 10 === 0;
}
