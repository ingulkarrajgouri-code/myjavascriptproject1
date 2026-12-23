const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
const menuBtn =
    document.getElementById("menuBtn");
const navMenu =
    document.getElementById("navMenu");
menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    const icon =
        menuBtn.querySelector("i");
    if (navMenu.classList.contains("open")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});
document.querySelectorAll(".nav-link")
    .forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            const icon =
                menuBtn.querySelector("i");
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        });
    });
const sections =
    document.querySelectorAll("section");
const navLinks =
    document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop =
            section.offsetTop - 150;
        const sectionHeight =
            section.offsetHeight;
        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {
            current =
                section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (
            link.getAttribute("href")
            === `#${current}`
        ) {
            link.classList.add("active");
        }
    });
});
const revealElements =
    document.querySelectorAll(".reveal");
const revealObserver =
    new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target
                        .classList
                        .add("visible");
                    revealObserver
                        .unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );
revealElements.forEach(element => {
    revealObserver.observe(element);
});
const eventForm =
    document.getElementById("eventForm");
const detailsButtonContainer =
    document.getElementById(
        "detailsButtonContainer"
    );
const successMessage =
    document.getElementById(
        "successMessage"
    );
eventForm.addEventListener(
    "submit",
    function(event) {
        event.preventDefault();
        const selectedStyle =
            document.querySelector(
                'input[name="eventStyle"]:checked'
            );
        const eventDetails = {
            name:
                document
                .getElementById("fullName")
                .value
                .trim(),
            email:
                document
                .getElementById("email")
                .value
                .trim(),
            eventType:
                document
                .getElementById("eventType")
                .value,
            guests:
                document
                .getElementById("guests")
                .value,
            eventDate:
                document
                .getElementById("eventDate")
                .value,
            budget:
                document
                .getElementById("budget")
                .value,
            style:
                selectedStyle
                    ? selectedStyle.value
                    : "Not specified",
            venue:
                document
                .getElementById("venue")
                .value
                .trim(),
            message:
                document
                .getElementById("message")
                .value
                .trim()
        };
        localStorage.setItem(
            "evaraEventDetails",
            JSON.stringify(eventDetails)
        );
        successMessage
            .classList
            .add("show");
        detailsButtonContainer
            .classList
            .add("show");
        const submitButton =
            eventForm
            .querySelector(".submit-btn");
        submitButton.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Event Plan Created
        `;
        submitButton.style.background =
            "#60445c";
        setTimeout(() => {
            detailsButtonContainer
                .scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
        }, 500);
    }
);
const viewDetailsBtn =
    document.getElementById(
        "viewDetailsBtn"
    );
const detailsModal =
    document.getElementById(
        "detailsModal"
    );
function displayEventDetails() {
    const savedDetails =
        localStorage.getItem(
            "evaraEventDetails"
        );
    if (!savedDetails) {
        alert(
            "Please submit your event details first."
        );
        return;
    }
    const details =
        JSON.parse(savedDetails);
    document
        .getElementById("detailName")
        .textContent =
        details.name || "-";
    document
        .getElementById("detailEmail")
        .textContent =
        details.email || "-";
    document
        .getElementById("detailEventType")
        .textContent =
        details.eventType || "-";
    document
        .getElementById("detailGuests")
        .textContent =
        details.guests
            ? details.guests + " guests"
            : "-";
    if (details.eventDate) {
        const date =
            new Date(
                details.eventDate
                + "T00:00:00"
            );
        document
            .getElementById("detailDate")
            .textContent =
            date.toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                }
            );
    } else {
        document
            .getElementById("detailDate")
            .textContent = "-";
    }
    document
        .getElementById("detailBudget")
        .textContent =
        details.budget || "-";
    document
        .getElementById("detailStyle")
        .textContent =
        details.style || "-";
    document
        .getElementById("detailVenue")
        .textContent =
        details.venue || "Not specified";
    document
        .getElementById("detailMessage")
        .textContent =
        details.message ||
        "No special requirements";
    detailsModal
        .classList
        .add("show");
    document.body.style.overflow =
        "hidden";
}
viewDetailsBtn.addEventListener(
    "click",
    displayEventDetails
);
const closeModal =
    document.getElementById(
        "closeModal"
    );
const closeDetails =
    document.getElementById(
        "closeDetails"
    );
function closeEventModal() {
    detailsModal
        .classList
        .remove("show");
    document.body.style.overflow =
        "";
}
closeModal.addEventListener(
    "click",
    closeEventModal
);
closeDetails.addEventListener(
    "click",
    closeEventModal
);
detailsModal.addEventListener(
    "click",
    function(event) {
        if (
            event.target ===
            detailsModal
        ) {
            closeEventModal();
        }
    }
);
document.addEventListener(
    "keydown",
    function(event) {
        if (event.key === "Escape") {
            closeEventModal();
        }
    }
);
window.addEventListener(
    "DOMContentLoaded",
    () => {
        const savedDetails =
            localStorage.getItem(
                "evaraEventDetails"
            );
        if (savedDetails) {
            detailsButtonContainer
                .classList
                .add("show");
        }
        const eventDate =
            document.getElementById(
                "eventDate"
            );
        const today =
            new Date()
            .toISOString()
            .split("T")[0];
        eventDate.min = today;
    }
);
const eventCards =
    document.querySelectorAll(
        ".event-card"
    );
eventCards.forEach(card => {
    card.addEventListener(
        "click",
        () => {
            const eventName =
                card
                .querySelector("h3")
                .textContent
                .trim();
            const eventSelect =
                document.getElementById(
                    "eventType"
                );
            let found = false;
            for (
                let i = 0;
                i < eventSelect.options.length;
                i++
            ) {
                if (
                    eventSelect
                    .options[i]
                    .text
                    .toLowerCase()
                    .includes(
                        eventName.toLowerCase()
                    )
                ) {
                    eventSelect.selectedIndex =
                        i;
                    found = true;
                    break;
                }
            }
            document
                .getElementById("plan")
                .scrollIntoView({
                    behavior: "smooth"
                });
            if (found) {
                setTimeout(() => {
                    eventSelect.focus();
                }, 700);
            }
        }
    );
});
const backTop =
    document.getElementById(
        "backTop"
    );
window.addEventListener(
    "scroll",
    () => {
        if (window.scrollY > 500) {
            backTop
                .classList
                .add("show");
        } else {
            backTop
                .classList
                .remove("show");
        }
    }
);
backTop.addEventListener(
    "click",
    () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);
