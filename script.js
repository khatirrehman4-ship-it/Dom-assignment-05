// Task 1: Button Click Event
const clickMeBtn = document.getElementById("clickMeBtn");
clickMeBtn.addEventListener("click", function () {
  alert("Button Clicked Successfully");
});

// Task 2: Change Text on Click
const changeTextBtn = document.getElementById("changeTextBtn");
const textTarget = document.getElementById("textTarget");
changeTextBtn.addEventListener("click", function () {
  textTarget.textContent = "Text Updated Successfully";
});

// Task 3: Background Color Change
const changeBgBtn = document.getElementById("changeBgBtn");
const colors = ["#f4f6f9", "#fef3c7", "#dbeafe", "#dcfce7", "#fce7f3"];
let colorIndex = 0;

changeBgBtn.addEventListener("click", function () {
  colorIndex = (colorIndex + 1) % colors.length;
  document.body.style.backgroundColor = colors[colorIndex];
});

// Task 4: Input Event (Live Typing)
const liveInput = document.getElementById("liveInput");
const liveOutput = document.getElementById("liveOutput");
liveInput.addEventListener("input", function () {
  liveOutput.textContent = liveInput.value;
});

// Task 5: Mouse Events
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseenter", function () {
  hoverBox.classList.add("hovered");
});

hoverBox.addEventListener("mouseleave", function () {
  hoverBox.classList.remove("hovered");
});

// Task 6: Double Click Event
const dblClickBtn = document.getElementById("dblClickBtn");
dblClickBtn.addEventListener("dblclick", function () {
  alert("Double Click Detected");
});