taskList.addEventListener("click", function(e) {
  const icon = e.target;
  if (icon.classList.contains("fa-trash")) {
    icon.closest("li").classList.add("deleting");
    deleting(icon);
  }
});

function deleting(icon) {
  setTimeout(() => {
    icon.closest("li").remove();
    numCheckTask();
    setTask();
    setNumCheck();
    
    if (taskList.children.length === 0) {
      hiddenDeleteAll();
    }
  }, 500);
}