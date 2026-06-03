const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addButton");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
    if (input.value.trim() === "") return;
    let li = document.createElement("li");
    li.innerText = input.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "X";
    delBtn.addEventListener("click", function () {
        li.remove();
    })

    li.addEventListener("click", function () {
        li.classList.toggle("done");
    })

    li.appendChild(delBtn);
    list.appendChild(li);
    input.value = "";
})

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addBtn.click();
    }
})