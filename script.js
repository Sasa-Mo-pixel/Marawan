/* loader */
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        loader.style.opacity = "0";
        loader.style.transition = "0.5s";
        setTimeout(() => loader.style.display = "none", 500);
    }, 1500);
});

/* open links */
function openLink(link) {
    window.open(link, '_blank');
}

/* copy */
function copyText(text, message) {
    navigator.clipboard.writeText(text);

    let t = document.getElementById('toast');
    t.innerText = message;
    t.classList.add('show');

    setTimeout(() => t.classList.remove('show'), 2000);
}

/* background movement */
document.addEventListener("mousemove", e => {
    const bg = document.querySelector(".background");
    let x = (e.clientX / window.innerWidth - 0.5) * 10;
    let y = (e.clientY / window.innerHeight - 0.5) * 10;
    bg.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
});