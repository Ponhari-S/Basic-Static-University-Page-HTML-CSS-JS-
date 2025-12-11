document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const inputs = document.querySelectorAll(".reg-input");

    form.addEventListener("submit", function (event) {

        const fullName = inputs[0].value.trim();
        const regNo = inputs[1].value.trim();
        const email = inputs[2].value.trim();
        const phone = inputs[3].value.trim();

        const nameRegex = /^[A-Za-z ]{3,}$/;
        if (!nameRegex.test(fullName)) {
            alert("Full Name must contain only letters and spaces (minimum 3 characters).");
            event.preventDefault();
            return;
        }

        const regRegex = /^[A-Za-z0-9]{9}$/;
        if (!regRegex.test(regNo)) {
            alert("Registration Number must be alphanumeric (9 characters).");
            event.preventDefault();
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            event.preventDefault();
            return;
        }

        const phoneRegex = /^[6-9][0-9]{9}$/;
        if (!phoneRegex.test(phone)) {
            alert("Phone Number must be a valid 10-digit Indian number starting with 6-9.");
            event.preventDefault();
            return;
        }

        alert("Registration Successful!");
    });
});