function openLink(link) {
    window.open(link, '_blank');
}

function copyText(text, message) {
    navigator.clipboard.writeText(text);

    let t = document.getElementById('toast');
    t.innerText = message;
    t.classList.add('show');

    setTimeout(() => t.classList.remove('show'), 2000);
}

/* حركة الماوس */
document.addEventListener("mousemove", e => {
    const bg = document.querySelector(".background");

    let x = (e.clientX / window.innerWidth - 0.5) * 20;
    let y = (e.clientY / window.innerHeight - 0.5) * 20;

    bg.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
});