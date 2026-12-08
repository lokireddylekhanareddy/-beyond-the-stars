// CREATE STARS

const starContainer = document.getElementById("stars");

for (let i = 0; i < 120; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    starContainer.appendChild(star);
}


// PAGE NAVIGATION

function changeScreen(current, next) {

    const currentPage = document.getElementById(current);
    const nextPage = document.getElementById(next);

    if (!currentPage || !nextPage) {
        console.error("Page not found:", current, next);
        return;
    }

    currentPage.classList.remove("active");
    nextPage.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// PLANET MESSAGES

function showMessage(number) {

    const title = document.getElementById("planet-title");
    const message = document.getElementById("planet-message");

    if (number === 1) {

        title.textContent = "Our Chaos ✧";

        message.textContent =
            "Our silly fights, random arguments, teasing and endless nonsense. Even our chaos is special to me.";

    }

    else if (number === 2) {

        title.textContent = "Little Moments ☾";

        message.textContent =
            "Sometimes the smallest moments become the biggest memories. I hope we make many more together.";

    }

    else if (number === 3) {

        title.textContent = "Forever Us ✦";

        message.textContent =
            "Whatever happens, wherever life takes us, you'll always have a special place in my universe.";

    }

}


// SECRET MESSAGE

function revealSecret() {

    const secret = document.getElementById("secret-message");

    secret.classList.toggle("show");

}


// RESTART WEBSITE

function restartWebsite() {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("welcome").classList.add("active");

    document.getElementById("secret-message").classList.remove("show");

    document.getElementById("planet-title").textContent = "Choose a Planet";

    document.getElementById("planet-message").textContent =
        "Click on any planet to discover a little message.";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}