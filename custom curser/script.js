const cursor = document.querySelector('.cursor');
const main = document.getElementById('main');

window.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX, y: e.clientY, duration: 0.5, ease: "Power1.out"});
    })

main.addEventListener('mouseenter', () => {
    cursor.textContent = "View more";

    gsap.to(cursor,{
        width:100
    })
}