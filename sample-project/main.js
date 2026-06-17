gsap.registerPlugin(ScrollTrigger);

// HERO LOAD
gsap.to(".line", {
  opacity: 1,
  y: 0,
  stagger: 0.2,
  duration: 1
});

// HERO SCROLL
gsap.to(".line", {
  y: -200,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});

// SECTION 2
gsap.from(".image-side", {
  x: -200,
  opacity: 0,
  scrollTrigger: {
    trigger: ".split-section",
    start: "top 80%"
  }
});

gsap.from(".content-side", {
  x: 200,
  opacity: 0,
  scrollTrigger: {
    trigger: ".split-section",
    start: "top 80%"
  }
});

// SECTION 3
gsap.from(".card", {
  scale: 0.5,
  opacity: 0,
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".cards-section",
    start: "top 80%"
  }
});

// SECTION 4
gsap.to(".horizontal-section", {
  xPercent: -200,
  ease: "none",
  scrollTrigger: {
    trigger: ".horizontal-wrapper",
    pin: true,
    scrub: 1,
    end: "+=3000"
  }
});

// SECTION 5
gsap.from(".mask-text", {
  y: 200,
  opacity: 0,
  scrollTrigger: {
    trigger: ".text-reveal",
    start: "top 80%"
  }
});

// SECTION 6
gsap.from(".footer-cta *", {
  opacity: 0,
  y: 100,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".footer-cta",
    start: "top 80%"
  }
});