function numCheckTask() {
  const checkedCount = document.getElementsByClassName("checked").length;
  const totalCount = taskList.children.length;
  checkTask.innerHTML = `${checkedCount} / ${totalCount}`;
}

function setNumCheck() {
  localStorage.setItem("numCheck", checkTask.innerHTML);
}

function getNumCheck() {
  const savedCount = localStorage.getItem("numCheck");
  if (savedCount) {
    checkTask.innerHTML = savedCount;
  }
}
