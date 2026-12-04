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


form.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let subject = document.getElementById("subject");
    let message = document.getElementById("message");

    let nameerror = document.getElementById("nameerror");
    let emailerror = document.getElementById("emailerror");
    let subjecterror = document.getElementById("subjecterror");
    let messageerror = document.getElementById("messageerror");

    nameerror.textContent = "";
    emailerror.textContent = "";
    subjecterror.textContent = "";
    messageerror.textContent = "";

    let isvalid = true;

    if (name.value.trim() === "") {
        nameerror.textContent = "Name is required";
        isvalid = false;
    }
    if (email.value.trim() === "") {
        emailerror.textContent = "Email is required";
        isvalid = false;
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        emailerror.textContent = "Enter a valid Email";
        isvalid = false;
    }
    if (subject.value.trim() === "") {
        subjecterror.textContent = "Subject is required";
        isvalid = false;
    }
    if (message.value.trim() === "") {
        messageerror.textContent = "Message is required";
        isvalid = false;
    }

    if (isvalid) {
        let mailBody = "Name: " + name.value.trim() + "\nEmail: " + email.value.trim() + "\n\n" + message.value.trim();
        window.location.href = "mailto:sabari12680@gmail.com?subject=" + encodeURIComponent(subject.value.trim()) + "&body=" + encodeURIComponent(mailBody);
        form.querySelectorAll("input, textarea").forEach(function (field) {
            field.value = "";
        });

        nameerror.textContent = "";
        emailerror.textContent = "";
        subjecterror.textContent = "";
        messageerror.textContent = "";

    }
});

form.addEventListener("reset", function (event) {
    let nameerror = document.getElementById("nameerror");
    let emailerror = document.getElementById("emailerror");
    let subjecterror = document.getElementById("subjecterror");
    let messageerror = document.getElementById("messageerror");

    nameerror.textContent = "";
    emailerror.textContent = "";
    subjecterror.textContent = "";
    messageerror.textContent = "";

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


document.getElementById("resume-button").addEventListener("click", function () {
    window.open("new resume 1.pdf", "_blank");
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
