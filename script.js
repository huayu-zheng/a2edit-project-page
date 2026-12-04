"use strict";

function enableChoices(links, onChange) {
  for (const link of links) {
    link.setAttribute("role", "button");
    link.setAttribute("aria-pressed", String(link.classList.contains("selected")));
    link.addEventListener("keydown", (event) => {
      if (event.key === " ") {
        event.preventDefault();
        link.click();
      }
    });
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      for (const choice of links) {
        const selected = choice === link;
        choice.classList.toggle("selected", selected);
        choice.setAttribute("aria-pressed", String(selected));
      }
      onChange(link);
    });
  }
}

const comparison = document.querySelector(".comparison");
const imageCompare = document.querySelector("#comparison-view");
const range = document.querySelector("#split-position");
const editedImage = document.querySelector("#edited-image");
const maskedImage = document.querySelector("#masked-image");
const exampleStatus = document.querySelector("#example-status");

function updateSplit() {
  const percent = Number(range.value);
  imageCompare.style.setProperty("--split", percent + "%");
  range.setAttribute("aria-valuetext", percent + "% masked target, " + (100 - percent) + "% edited result");
}
range.addEventListener("input", updateSplit);
updateSplit();
comparison.classList.add("interactive");

enableChoices(document.querySelectorAll(".reference-choice"), (link) => {
  const prefix = "assets/examples/" + link.dataset.example;
  maskedImage.src = prefix + "-masked.webp";
  editedImage.src = prefix + "-edited.webp";
  editedImage.alt = link.dataset.description;
  exampleStatus.textContent = link.textContent.trim() + ". " + link.dataset.description + ".";
});

const galleryImage = document.querySelector("#gallery-image");
const galleryImageLink = document.querySelector("#gallery-image-link");
const fullFigure = document.querySelector("#gallery-full");
const galleryCaption = document.querySelector("#gallery-caption");

enableChoices(document.querySelectorAll(".gallery-choice"), (link) => {
  galleryImage.width = Number(link.dataset.width);
  galleryImage.height = Number(link.dataset.height);
  galleryImage.alt = link.dataset.alt;
  galleryImage.src = link.dataset.preview;
  galleryImageLink.href = link.href;
  galleryImageLink.setAttribute("aria-label", "View full-size figure for " + link.textContent.trim());
  fullFigure.href = link.href;
  galleryCaption.textContent = link.dataset.caption;
});

const copyButton = document.querySelector("#copy-citation");
const citation = document.querySelector("#bibtex");
const copyStatus = document.querySelector("#copy-status");
copyButton.hidden = false;

copyButton.addEventListener("click", async () => {
  if (location.protocol !== "file:" && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copyStatus.textContent = "BibTeX copied.";
      return;
    } catch {
      // File previews and some browser settings require selection-based copying.
    }
  }
  const selection = window.getSelection();
  const selectedCitation = document.createRange();
  selectedCitation.selectNodeContents(citation);
  selection.removeAllRanges();
  selection.addRange(selectedCitation);
  try {
    if (document.execCommand("copy")) {
      selection.removeAllRanges();
      copyStatus.textContent = "BibTeX copied.";
      return;
    }
  } catch {
    // Keep the citation selected for a manual copy.
  }
  copyStatus.textContent = "Citation selected. Use your device’s Copy command.";
});
