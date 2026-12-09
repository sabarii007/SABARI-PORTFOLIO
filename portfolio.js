// TOGGLE BUTTON

let menubtn = document.getElementById("menubtn");
let navbar = document.getElementById("navbar");

menubtn.addEventListener("click", function () {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menubtn.textContent = "✕";
    } else {
        menubtn.textContent = "☰";
    }
});

let navLinks = navbar.querySelectorAll("a");
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menubtn.textContent = "☰";
    });
});


//FORM VALIDATION
let form = document.getElementById("form");
let formstatus = document.getElementById("formstatus");

function setError(id, text) {
    document.getElementById(id + "error").textContent = text;
    return text === "";
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    formstatus.textContent = "";

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();
    let emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    let results = [
        setError("name", name ? "" : "Name is required"),
        setError("email", emailOk ? "" : "Enter a valid Email"),
        setError("subject", subject ? "" : "Subject is required"),
        setError("message", message ? "" : "Message is required")
    ];

    if (results.includes(false)) {
        return;
    }

    let button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    formstatus.textContent = "Sending...";

    try {
        let response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        });

        if (!response.ok) {
            throw new Error("Send failed");
        }

        form.reset();
        formstatus.textContent = "Message sent successfully!";
    } catch (error) {
        formstatus.textContent = "Message not sent. Please try again.";
    }

    button.disabled = false;
});

form.addEventListener("reset", function () {
    ["name", "email", "subject", "message"].forEach(function (id) {
        setError(id, "");
    });
    formstatus.textContent = "";
});
// READ MORE /READ LESS

let abouttext = document.getElementById("abouttext");
let moretext = document.getElementById("moretext");
let readbtn = document.getElementById("readbtn");

readbtn.addEventListener("click", function () {
    if (moretext.style.display === "none") {
        moretext.style.display = "inline";
        readbtn.textContent = "ReadLess...";
    }
    else {
        moretext.style.display = "none";
        readbtn.textContent = "ReadMore...";
    }

});

// ANIMATION

let aboutLink = document.querySelector('a[href="#about"]');
let aboutheading = document.querySelector("#about .about-me h1");

aboutLink.addEventListener("click", function () {
    aboutheading.classList.add("hidden");
    aboutheading.classList.remove("aboutanimate");

    void aboutheading.offsetWidth;

    aboutheading.classList.add("aboutanimate");

});

let homelink = document.querySelector('a[href="#home"]');
let homeheading = document.querySelector("#home .home h1");

homelink.addEventListener("click", function (event) {
    homeheading.classList.remove("animate");

    void homeheading.offsetWidth;

    homeheading.classList.add("animate");

    
});

// homeheading.style.borderRight= "none";

let educationlink = document.querySelector('a[href="#education"]');
let educationheading = document.querySelector("#education h1");

educationlink.addEventListener("click", function () {
    educationheading.classList.remove("educationanimate");

    void educationheading.offsetWidth;

    educationheading.classList.add("educationanimate");
});

let skillslink = document.querySelector('a[href="#skills"]');
let skillsheading = document.querySelectorAll("#skills h1");

skillslink.addEventListener("click", function () {

    skillsheading.forEach(function (h1) {
        h1.classList.remove("skillsanimate");

        void h1.offsetWidth;

        h1.classList.add("skillsanimate");
    })


});

let projectlink = document.querySelector('a[href="#projects"]');
let projectheading = document.querySelector("#projects .project-header h1");

projectlink.addEventListener("click", function () {
    projectheading.classList.remove("projectanimate");

    void projectheading.offsetWidth;

    projectheading.classList.add("projectanimate");
});

let contactlink = document.querySelector('a[href="#contact"]');
let contactheading = document.querySelector("#contact .contact h1");

contactlink.addEventListener("click", function () {
    contactheading.classList.remove("contactanimate");

    void contactheading.offsetWidth;

    contactheading.classList.add("contactanimate");
});


document.getElementById("year").textContent = new Date().getFullYear();

let viewAll = document.getElementById("viewAllProjects");
let projectModal = document.getElementById("projectModal");
let pmTrack = document.getElementById("pmTrack");
let pmClose = document.getElementById("pmClose");
let pmSlides = [];
let pmIndex = 0;

function centerSlide() {
    let slide = pmSlides[pmIndex];
    let viewport = pmTrack.parentElement;
    let x = viewport.clientWidth / 2 - (slide.offsetLeft + slide.offsetWidth / 2);
    pmTrack.style.transform = "translateX(" + x + "px)";
}

function showSlide(index) {
    pmIndex = index;
    pmSlides.forEach(function (slide, i) {
        slide.classList.toggle("active", i === index);
    });
    centerSlide();
}

document.querySelectorAll(".project-contents > section").forEach(function (card, i) {
    let slide = document.createElement("div");
    slide.className = "pm-slide";
    slide.appendChild(card.cloneNode(true));
    slide.addEventListener("click", function () {
        if (i !== pmIndex) {
            showSlide(i);
        }
    });
    pmTrack.appendChild(slide);
    pmSlides.push(slide);
});

function openProjects() {
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.getElementById("pmClose").focus();
    document.body.style.overflow = "hidden";
    pmTrack.style.transition = "none";
    showSlide(0);
    void pmTrack.offsetWidth;
    pmTrack.style.transition = "";
}

function closeProjects() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

viewAll.addEventListener("click", function (event) {
    event.preventDefault();
    openProjects();
});

pmClose.addEventListener("click", closeProjects);

projectModal.addEventListener("click", function (event) {
    if (event.target === projectModal || event.target === pmTrack.parentElement) {
        closeProjects();
    }
});

document.addEventListener("keydown", function (event) {
    if (!projectModal.classList.contains("open")) {
        return;
    }
    if (event.key === "Escape") {
        closeProjects();
    } else if (event.key === "ArrowRight" && pmIndex < pmSlides.length - 1) {
        showSlide(pmIndex + 1);
    } else if (event.key === "ArrowLeft" && pmIndex > 0) {
        showSlide(pmIndex - 1);
    }
});

window.addEventListener("resize", function () {
    if (projectModal.classList.contains("open")) {
        pmTrack.style.transition = "none";
        centerSlide();
        void pmTrack.offsetWidth;
        pmTrack.style.transition = "";
    }
});
