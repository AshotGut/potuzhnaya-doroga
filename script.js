const grandmaFrames = [
  { src: "img/grandma_normal.png", alt: "Бабушка на зебре (обычная)" },
  { src: "img/grandma_shock.png", alt: "Бабушка на зебре (испуг)" },
  { src: "img/grandma_angry.png", alt: "Бабушка на зебре (злая)" }
];

let frameIndex = 0;
const preview = document.getElementById("grandmaPreview");
const toggleBtn = document.getElementById("btnToggleGrandma");

if (preview && toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    frameIndex = (frameIndex + 1) % grandmaFrames.length;
    preview.src = grandmaFrames[frameIndex].src;
    preview.alt = grandmaFrames[frameIndex].alt;
  });
}

