let busy = false;

window.addEventListener("wheel", (event) => {
  const atBottom = window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;

  if (atBottom && event.deltaY > 0 && !busy) {
    busy = true;

    document.querySelector("section").animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-30px)" },
        { transform: "translateY(0)" },
      ],
      { duration: 400, easing: "ease-out" }
    ).onfinish = () => (busy = false);
  }
}, { passive: true });