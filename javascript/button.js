const audio = document.getElementById("audio");
const button = document.getElementById("toggle-btn");

button.addEventListener("click", () => {
    if (audio.paused) {
	audio.play();
    } else {
	audio.pause();
    }
});
