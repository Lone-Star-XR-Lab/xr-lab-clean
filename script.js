function showPlaceholderForImage(img) {
  const placeholder = img.nextElementSibling;
  if (!placeholder || !placeholder.classList.contains("placeholder")) {
    return;
  }

  img.classList.add("is-hidden");
  placeholder.classList.remove("is-hidden");
}

document.querySelectorAll(".step-image").forEach((img) => {
  img.addEventListener("error", () => showPlaceholderForImage(img));

  if (img.complete && img.naturalWidth === 0) {
    showPlaceholderForImage(img);
  }
});
