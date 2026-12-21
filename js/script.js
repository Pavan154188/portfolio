
        if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            document.documentElement.classList.add("js");
            const observer = new IntersectionObserver((entries, observer) => entries.forEach(entry => {if (entry.isIntersecting) {entry.target.classList.add("show"); observer.unobserve(entry.target);} }), {threshold: .1});
            document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
        }

    const profileImage = new Image();
    profileImage.onload = () => (document.querySelector(".ring").style.setProperty("--profile-image", 'url("' + profileImage.src + '")'), document.querySelector(".ring").classList.add("has-photo"));
    profileImage.src = "../images/profile.jpg";