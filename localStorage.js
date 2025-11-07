function setTask() {
  localStorage.setItem("list", taskList.innerHTML);
}

function getTask() {
  taskList.innerHTML = localStorage.getItem("list") || "";
}

function showDeleteAll() {
  deleteAll.classList.remove("disable");
  localStorage.setItem("deleteAllVisible", "true");
}

function hiddenDeleteAll() {
  deleteAll.classList.add("disable");
  localStorage.setItem("deleteAllVisible", "false");
}


