gsap.from(".chat-item", {
	opacity: 0,
	y: 30,
	duration: 1,
	delay: 0.5,
	ease: "back.out(1.7)",
	stagger: 0.2
});

gsap.from(".chat-item--me", {
opacity: 0,
x: 50,
duration: 0.8,
stagger: 0.3,
ease: "power2.out"
});

gsap.from(".chat-item--bot", {
opacity: 0,
x: -50,
duration: 0.8,
stagger: 0.3,
ease: "power2.out"
});