function toggleAnswer(button, showText = "Показать ответ", hideText = "Скрыть ответ") {
    const answer = button.nextElementSibling;

    if (window.getComputedStyle(answer).display === "none") {
        answer.style.display = "block";
        button.textContent = hideText;
    } else {
        answer.style.display = "none";
        button.textContent = showText;
    }
}


const course = {
    title: "JavaScript",
    showInfo() {
        console.log("Курс программирования " + this.title);
    }
};

course.showInfo();

const item  = document.getElementById("item");
const item1  = document.getElementById("item1");
const item2  = document.getElementById("item2");
const dropzone = document.getElementById("dropzone");

item.addEventListener("dragstart", function(e) {
    e.dataTransfer.setData("text", e.target.id);
});
item1.addEventListener("dragstart", function(e) {
    e.dataTransfer.setData("text", e.target.id);
});
item2.addEventListener("dragstart", function(e) {
    e.dataTransfer.setData("text", e.target.id);
});
dropzone.addEventListener("dragover", function(e) {
    e.preventDefault();
});

dropzone.addEventListener("drop", function(e) {
    e.preventDefault();
    const data = e.dataTransfer.getData("text");
    e.target.appendChild(document.getElementById(data));
});