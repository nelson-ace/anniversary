let currentUser = "";
let currentSlide = 0;

let captions = [
    "My favorite smile 💖",
    "Every moment matters 💕",
    "You mean everything ❤️"
];

function login() {
    let u = username.value;
    let p = password.value;

    if (u === "Nelson" && p === "1234") {
        currentUser = "Nelson";
        openDashboard();
    } else if (u === "Migad" && p === "20/05/2025") {
        currentUser = "Migad";
        openDashboard();
    } else {
        status.innerText = "Wrong login ❌";
    }
}

function openDashboard() {
    loginBox.style.display = "none";
    dashboard.style.display = "block";
    welcome.innerText = "Welcome " + currentUser + " 💖";

    bgMusic.play();
    startSlideshow();
    typeText(caption, captions[0]);
}

function saveMessage() {
    localStorage.setItem(currentUser, message.value);
    alert("Saved 💾");
}

function loadMessage() {
    let msg = localStorage.getItem(currentUser);
    if (msg) message.value = msg;
    else alert("No message ❌");
}

function showLove() {
    alert("I love you so much 💕");
}

function toggleMusic() {
    bgMusic.paused ? bgMusic.play() : bgMusic.pause();
}

function openVideo() {
    window.location.href = "video.html";
}

function openGallery() {
    window.location.href = "gallery.html";
}

/* slideshow */
function startSlideshow() {
    let slides = document.querySelectorAll(".slide");

    setInterval(() => {
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("active");
        typeText(caption, captions[currentSlide]);
    }, 3000);
}

function typeText(el, text) {
    el.innerText = "";
    let i = 0;
    function type() {
        if (i < text.length) {
            el.innerText += text[i++];
            setTimeout(type, 50);
        }
    }
    type();
}