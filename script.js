document.addEventListener("DOMContentLoaded", () => {

    /* ---------- Mobile nav toggle ---------- */
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => navLinks.classList.remove("open"));
        });
    }

    /* ---------- Hero terminal typewriter ---------- */
    const typedLine = document.getElementById("typed-line");
    if (typedLine) {
        const messages = [
            "open_to_work --role=\"Flutter / Python Developer\"",
            "echo \"Let's build something.\""
        ];
        let msgIndex = 0, charIndex = 0, deleting = false;

        function type() {
            const current = messages[msgIndex];
            if (!deleting) {
                typedLine.textContent = current.slice(0, charIndex + 1);
                charIndex++;
                if (charIndex === current.length) {
                    deleting = true;
                    setTimeout(type, 1800);
                    return;
                }
            } else {
                typedLine.textContent = current.slice(0, charIndex - 1);
                charIndex--;
                if (charIndex === 0) {
                    deleting = false;
                    msgIndex = (msgIndex + 1) % messages.length;
                }
            }
            setTimeout(type, deleting ? 30 : 55);
        }
        type();
    }

    /* ---------- CV Download interaction ---------- */
    const CV_PATH = "Mahnoor_Siddiqui_CV.pdf";
    const CV_FILENAME = "Mahnoor_Siddiqui_CV.pdf";

    function wireDownloadButton(btn, labelEl) {
        if (!btn) return;
        let busy = false;
        btn.addEventListener("click", () => {
            if (busy) return;
            busy = true;
            const originalText = labelEl.textContent;

            // trigger the real download immediately
            const link = document.createElement("a");
            link.href = CV_PATH;
            link.download = CV_FILENAME;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            btn.classList.add("downloading");
            labelEl.textContent = "Downloading...";

            setTimeout(() => {
                labelEl.textContent = "Downloaded ✓";
                setTimeout(() => {
                    btn.classList.remove("downloading");
                    labelEl.textContent = originalText;
                    busy = false;
                }, 1600);
            }, 900);
        });
    }

    wireDownloadButton(document.getElementById("download-cv-btn"), document.getElementById("cv-btn-text"));
    wireDownloadButton(document.getElementById("nav-cv-btn"), document.getElementById("nav-cv-btn"));
    wireDownloadButton(document.getElementById("download-cv-btn-2"), document.querySelector(".cv-btn-text-2"));

    /* ---------- Carousels (phone + window frames) ---------- */
    document.querySelectorAll("[data-carousel]").forEach(container => {
        const track = container.querySelector(".slide-track");
        const slides = track ? Array.from(track.children) : [];
        const count = slides.length;
        if (count === 0) return;

        let index = 0;
        const dotsWrap = container.querySelector(".slide-dots");
        const dots = [];

        if (dotsWrap) {
            slides.forEach((_, i) => {
                const dot = document.createElement("button");
                dot.setAttribute("aria-label", "Go to slide " + (i + 1));
                if (i === 0) dot.classList.add("active");
                dot.addEventListener("click", () => goTo(i));
                dotsWrap.appendChild(dot);
                dots.push(dot);
            });
        }

        function goTo(i) {
            index = (i + count) % count;
            track.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach((d, di) => d.classList.toggle("active", di === index));
        }

        const prevBtn = container.querySelector(".slide-nav.prev");
        const nextBtn = container.querySelector(".slide-nav.next");
        if (prevBtn) prevBtn.addEventListener("click", () => goTo(index - 1));
        if (nextBtn) nextBtn.addEventListener("click", () => goTo(index + 1));

        // gentle autoplay, pauses on hover
        let autoplay = setInterval(() => goTo(index + 1), 4200);
        container.addEventListener("mouseenter", () => clearInterval(autoplay));
        container.addEventListener("mouseleave", () => {
            autoplay = setInterval(() => goTo(index + 1), 4200);
        });
    });

    /* ---------- Desktop notification live demo ---------- */
    const toast = document.getElementById("notif-toast");
    const messages2 = [
        { title: "⏰ Time for a break", body: "Stretch, look away from the screen, and relax for a moment." },
        { title: "💧 Stay hydrated", body: "It's been a while — grab a glass of water." },
        { title: "🧘 Posture check", body: "Sit up straight and roll your shoulders back." }
    ];
    let notifIndex = 0;
    if (toast) {
        function cycleToast() {
            toast.classList.remove("show");
            setTimeout(() => {
                const msg = messages2[notifIndex % messages2.length];
                toast.querySelector(".toast-title").textContent = msg.title;
                toast.querySelector(".toast-body").textContent = msg.body;
                toast.classList.add("show");
                notifIndex++;
            }, 400);
        }
        cycleToast();
        setInterval(cycleToast, 4000);
    }

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealEls.forEach(el => io.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add("in"));
    }

});