document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const fadeAnimations = [
    { selector: ".fade-left", from: { x: -40 } },
    { selector: ".fade-right", from: { x: 40 } },
    { selector: ".fade-top", from: { y: -40 } },
    { selector: ".fade-bottom", from: { y: 40 } },
  ];

  fadeAnimations.forEach(({ selector, from }) => {
    gsap.utils.toArray(selector).forEach((el) => {
      gsap.fromTo(
        el,
        { ...from, opacity: 0, visibility: "visible" },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "bottom 10%",
            once: true,
          },
        }
      );
    });
  });
});


const hTracks = document.querySelectorAll(".h-universe-track");

hTracks.forEach((hTrack) => {
  const hItems = gsap.utils.toArray(hTrack.children);

  hItems.forEach((item) => {
    const clone = item.cloneNode(true);
    hTrack.appendChild(clone);
  });

  const totalWidth = hTrack.scrollWidth / 2;

  gsap.to(hTrack, {
    x: -totalWidth,
    duration: 70,
    ease: "none",
    repeat: -1,
 
  });
});

const hRightTracks = document.querySelectorAll(".h-universe-track--right");

hRightTracks.forEach((track) => {
  track.innerHTML += track.innerHTML;

  const width = track.scrollWidth / 2;

  gsap.fromTo(
    track,
    { x: -width }, 
    {
      x: 0,
      duration: 70,
      ease: "none",
      repeat: -1,

    }
  );
});


const hWorkTracks = document.querySelectorAll(".h-work-partners-track");

hWorkTracks.forEach((track) => {
  const items = Array.from(track.children);

  items.forEach((item) => track.appendChild(item.cloneNode(true)));

  const totalWidth = track.scrollWidth / 2;

  gsap.to(track, {
    x: -totalWidth,
    duration: 70,
    ease: "none",
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize((x) => parseFloat(x) % -totalWidth),
    },
  });
});








document.querySelector(".h-hero-input-box") &&
  document.addEventListener("DOMContentLoaded", () => {
    const box = document.querySelector(".h-hero-input-box");
    const input = box.querySelector("input");

    input.onfocus = () => box.classList.add("active");
    input.onblur = () => box.classList.remove("active");
  });

document.querySelector(".h-tolls-slide") &&
  document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".h-tolls-slide");

    const isMobile = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    ).matches;

    if (!isMobile) return; //

    slides.forEach((slide) => {
      slide.addEventListener("click", () => {
        if (slide.classList.contains("active")) {
          slide.classList.remove("active");
          return;
        }
        slides.forEach((s) => s.classList.remove("active"));

        slide.classList.add("active");
      });
    });
  });

document.addEventListener("DOMContentLoaded", function () {
  const hItems = document.querySelectorAll(".h-possibilities-item");
  if (hItems) {
    const hMediaBlocks = document.querySelectorAll(".h-possibilities-media");

    hItems[0].classList.add("h-active");
    hMediaBlocks[0].classList.add("h-active");

    hItems.forEach((hItem) => {
      hItem.addEventListener("click", function () {
        const hId = this.dataset.id;

        hItems.forEach((i) => i.classList.remove("h-active"));

        this.classList.add("h-active");

        hMediaBlocks.forEach((block) => {
          if (block.dataset.id === hId) {
            block.classList.add("h-active");
          } else {
            block.classList.remove("h-active");
          }
        });
      });
    });
  }
});
