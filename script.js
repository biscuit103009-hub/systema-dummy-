const durationCards = document.querySelectorAll(".duration-card");

durationCards.forEach(card => {
    card.addEventListener("click", () => {

        durationCards.forEach(c => {
            c.classList.remove("active-duration");
        });

        card.classList.add("active-duration");
    });
});

const navButtons = document.querySelectorAll(".nav-btn");

navButtons.forEach(button => {
    button.addEventListener("click", () => {

        navButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });
});

document.querySelectorAll(".primary-btn").forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.transform = "translateY(-3px) scale(1.03)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "";
    });

});
