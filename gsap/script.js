gsap.to(".box",{
    x: 300,
    delay: 2,
    backgroundColor: "orange",
    stagger: 0.2,
    repeat: -1,
    yoyo: true,
    ease: "slow.out"
})
gsap.from(".para",{
    delay: 3,
    x: -300,})