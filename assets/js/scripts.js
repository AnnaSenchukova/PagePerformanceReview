(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
const slider = document.querySelector(".process__list");
const slidesList = slider == null ? void 0 : slider.querySelectorAll(".process__item");
const dots = document.querySelectorAll(".process__dot");
if (slider && slidesList.length && dots.length) {
  const updateActiveDot = () => {
    const sliderCenter = slider.scrollLeft + slider.clientWidth / 2;
    let activeIndex = 0;
    let minDistance = Infinity;
    slidesList.forEach((slide, index) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(slideCenter - sliderCenter);
      if (distance < minDistance) {
        minDistance = distance;
        activeIndex = index;
      }
    });
    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("process__dot--active", isActive);
      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      slidesList[index].scrollIntoView({
        inline: "center",
        block: "nearest"
      });
    });
  });
  slider.addEventListener("scroll", updateActiveDot);
  const mobileBreakpoint = window.matchMedia("(max-width: 743.98px)");
  mobileBreakpoint.addEventListener("change", (event) => {
    if (event.matches) {
      slider.scrollLeft = 0;
    }
    updateActiveDot();
  });
  updateActiveDot();
}
const modal = document.querySelector("#modal");
const openButton = document.querySelector(".webinar__controls");
const video = modal.querySelector("#video__screen");
const playButton = modal.querySelector(".video__control");
const resetVideoState = () => {
  video.pause();
  video.currentTime = 0;
  video.removeAttribute("controls");
  playButton.classList.remove("is-hidden");
};
const openModal = () => {
  modal.classList.add("is-open");
  document.body.classList.add("no-scroll");
  modal.querySelector(".modal__close").focus();
};
const closeModal = () => {
  modal.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
  resetVideoState();
  openButton.focus();
};
const startVideo = () => {
  playButton.classList.add("is-hidden");
  video.setAttribute("controls", "");
  video.play();
};
openButton.addEventListener("click", openModal);
playButton.addEventListener("click", startVideo);
modal.addEventListener("click", (event) => {
  if (event.target.closest("[data-close]")) {
    closeModal();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});
video.addEventListener("ended", resetVideoState);
