// Food cards animation

document.querySelectorAll(".food").forEach(food => {

    food.addEventListener("mouseenter", () => {
        food.style.transform = "scale(1.08)";
    });

    food.addEventListener("mouseleave", () => {
        food.style.transform = "scale(1)";
    });

});

// Grocery cards animation

document.querySelectorAll(".grocrie").forEach(item => {

    item.addEventListener("mouseenter", () => {
        item.style.transform = "translateY(-5px)";
    });

    item.addEventListener("mouseleave", () => {
        item.style.transform = "translateY(0)";
    });

});