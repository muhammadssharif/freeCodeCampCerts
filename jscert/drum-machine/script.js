const display = document.getElementById("display");
const pads = document.querySelectorAll(".drum-pad");

function triggerPad(pad) {
  const audio = pad.querySelector(".clip");
  audio.currentTime = 0;
  audio.play();
  display.innerText = pad.dataset.name;
  pad.classList.add("active");
  setTimeout(() => pad.classList.remove("active"), 120);
}

pads.forEach((pad) => {
  pad.addEventListener("click", () => triggerPad(pad));
});

document.addEventListener("keydown", (event) => {
  const audio = document.getElementById(event.key.toUpperCase());
  if (!audio) {
    return;
  }
  triggerPad(audio.parentElement);
});
