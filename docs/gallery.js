(function () {
  var roots = Array.prototype.slice.call(document.querySelectorAll("[data-gallery]"));
  roots.forEach(initGallery);

  function initGallery(root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll(".gallery-slide"));
    var caption = root.querySelector("[data-gallery-caption]");
    var dotsWrap = root.querySelector("[data-gallery-dots]");
    var prev = root.querySelector("[data-gallery-prev]");
    var next = root.querySelector("[data-gallery-next]");
    var index = 0;
    var timer = null;
    var paused = false;

    if (!slides.length || !dotsWrap || !prev || !next) return;

    slides.forEach(function (_slide, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot";
      dot.setAttribute("aria-label", String(i + 1));
      dot.addEventListener("click", function () {
        show(i);
        restart();
      });
      dotsWrap.appendChild(dot);
    });

    var dots = Array.prototype.slice.call(dotsWrap.querySelectorAll(".gallery-dot"));

    function show(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === index);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
      });
      if (caption) caption.textContent = slides[index].getAttribute("data-caption") || "";
    }

    function tick() {
      if (!paused) show(index + 1);
    }

    function restart() {
      if (timer) clearInterval(timer);
      timer = setInterval(tick, 4200);
    }

    prev.addEventListener("click", function () {
      show(index - 1);
      restart();
    });
    next.addEventListener("click", function () {
      show(index + 1);
      restart();
    });
    root.addEventListener("mouseenter", function () { paused = true; });
    root.addEventListener("mouseleave", function () { paused = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function () { paused = false; });

    show(0);
    restart();
  }
})();
