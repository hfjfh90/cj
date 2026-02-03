const heartsContainer = document.querySelector(".hearts");
const music = document.getElementById("bgMusic");

function noClicked() {
  document.getElementById("tryAgain").style.display = "block";
}

function yesClicked() {
  document.getElementById("tryAgain").style.display = "none";
  document.getElementById("message").style.display = "block";
  music.play();
  createHearts();

  document.getElementById("questionSection").style.display = "none";
  document.getElementById("message").style.display = "block";
  music.play();
  createHearts();

}

function createHearts() {
  setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }, 300);
}