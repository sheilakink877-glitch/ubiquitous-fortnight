document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(".dog-card button");

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            const card = button.parentElement;
            const dogName = card.querySelector("h3").textContent;
            const price = card.querySelector("h4").textContent;

            // Replace with your WhatsApp number
            const phone = ;

            const message = `Hello! I'm interested in the ${dogName} priced at ${price}. Is it still available?`;

            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

            window.open(url, "_blank");
        });
    });

});