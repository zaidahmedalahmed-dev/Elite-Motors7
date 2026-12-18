
const search = document.getElementById("search");
const cars = document.querySelectorAll(".car");
const message = document.getElementById("message");

search.addEventListener("input", function() {
    let found = 0;
    let value = search.value.toLowerCase();

    cars.forEach(function(car) {
        let name = car.querySelector("h3").textContent.toLowerCase();

        if (name.includes(value)) {
            car.style.display = "block";
            found++;
        } else {
            car.style.display = "none";
        }
    });

    if (found === 0) {
        message.textContent = "No cars found.";
    } else {
        message.textContent = "";
    }
});
