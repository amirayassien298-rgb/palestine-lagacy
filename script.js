window.addEventListener("load", function () {
    const loader = document.querySelector(".loader");

    if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const id = this.getAttribute("href");
            const target = document.querySelector(id);

            if (!target) return;

            e.preventDefault();

            const navbarCollapse = document.querySelector(".navbar-collapse");
            if (navbarCollapse && navbarCollapse.classList.contains("show")) {
                const toggler = document.querySelector(".navbar-toggler");
                if (toggler) toggler.click();
            }

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    const revealElements = document.querySelectorAll(".reveal");
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
// Animation
    const revealOnScroll = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealOnScroll.unobserve(entry.target);
            } 
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    const counters = document.querySelectorAll(".stat-number");
    const statsSection = document.querySelector(".stats-section");
    let started = false;

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !started) {
                    counters.forEach(counter => {
                        const target = +counter.getAttribute("data-target");
                        const duration = 2000;
                        const increment = target / (duration / 16);
                        let current = 0;

                        const updateCounter = () => {
                            current += increment;
                            if (current < target) {
                                counter.innerText = Math.ceil(current);
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.innerText = target;
                                if (counter.hasAttribute("data-plus")) {
                                    counter.innerText += "+";
                                }
                            }
                        };

                        updateCounter();
                    });
                    started = true;
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

    const supportForm = document.getElementById("supportForm");

    if (supportForm) {
        supportForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const username = document.getElementById("username");
            const phone = document.getElementById("phone");
            const email = document.getElementById("email");
            const message = document.getElementById("message");
            const usernameError = document.getElementById("usernameError");
            const phoneError = document.getElementById("phoneError");
            const emailError = document.getElementById("emailError");
            const messageError = document.getElementById("messageError");
            const successMessage = document.getElementById("formSuccess");
            const submitButton = supportForm.querySelector(".btn-submit");

            [usernameError, phoneError, emailError, messageError].forEach(error => {
                if (error) {
                    error.textContent = "";
                    error.style.display = "none";
                }
            });

            if (successMessage) {
                successMessage.classList.remove("show");
                successMessage.textContent = "";
            }

            let isValid = true;
            const phonePattern = /^01[0-9]{9}$/;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

            if (username.value.trim() === "") {
                usernameError.textContent = "الرجاء إدخال الاسم.";
                usernameError.style.display = "block";
                isValid = false;
            }

            if (!phonePattern.test(phone.value.trim())) {
                phoneError.textContent = "رقم الهاتف يجب أن يكون 11 رقمًا ويبدأ بـ 01.";
                phoneError.style.display = "block";
                isValid = false;
            }

            if (!emailPattern.test(email.value.trim())) {
                emailError.textContent = "الرجاء إدخال بريد إلكتروني صحيح.";
                emailError.style.display = "block";
                isValid = false;
            }

            if (message.value.trim().length < 10) {
                messageError.textContent = "الرجاء كتابة رسالة لا تقل عن 10 أحرف.";
                messageError.style.display = "block";
                isValid = false;
            }

            if (!isValid || submitButton.disabled) return;

            submitButton.disabled = true;
            submitButton.textContent = "جارٍ الإرسال...";
            supportForm.reset();

            setTimeout(() => {
                if (successMessage) {
                    successMessage.textContent = "تم إرسال رسالتك بنجاح. شكرًا لدعمك.";
                    successMessage.classList.add("show");
                }

                submitButton.disabled = false;
                submitButton.textContent = "إرسال الرسالة";
            }, 600);
        });
    }
});
