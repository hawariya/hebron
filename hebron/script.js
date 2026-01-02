document.querySelectorAll(".slider").forEach(slider => {
  const slides = slider.querySelectorAll(".slide");
  let index = 0;

  setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 3000);
});
function openSermon(type) {
  if (type === "audio") {
    alert("Open Audio Sermons here");
    // You can open:
    // - an audio player
    // - a modal
    // - a section on the page
  }

  if (type === "video") {
    alert("Open Video Sermons here");
  }
}
