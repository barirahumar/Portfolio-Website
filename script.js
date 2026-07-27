// ===== Scroll Reveal Animation =====

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((el) => observer.observe(el));


// ===========================
// Mobile Menu
// ===========================

const menu = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menu.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});



// ===========================
// Typing Animation
// ===========================

const text = "Frontend Web Developer";

let index = 0;

function typeText() {

    if(index < text.length){

        document.getElementById("typing").textContent += text.charAt(index);

        index++;

        setTimeout(typeText,100);

    }

}

typeText();

// ===========================
// Counter Animation
// ===========================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = +counter.dataset.target;

            let count = 0;

            const updateCounter = () => {

                const increment = Math.ceil(target / 40);

                if (count < target) {

                    count += increment;

                    if (count > target) count = target;

                    if (target === 100) {
                        counter.innerHTML = count + "%";
                    } else {
                        counter.innerHTML = count + "+";
                    }

                    setTimeout(updateCounter, 40);

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach((counter) => counterObserver.observe(counter));


// ===========================
// Contact Form Validation
// ===========================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if(name === ""){

        alert("Please enter your name.");

        return;

    }

    if(email === ""){

        alert("Please enter your email.");

        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        alert("Please enter a valid email address.");

        return;

    }

    if(subject === ""){

        alert("Please enter the subject.");

        return;

    }

    if(message === ""){

        alert("Please write your message.");

        return;

    }

    alert("Message sent successfully! ✅");

    form.reset();

});

