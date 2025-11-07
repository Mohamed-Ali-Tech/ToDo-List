window.addEventListener("load", () => {
  const isVisible = localStorage.getItem("deleteAllVisible");
  
  if (isVisible === "true") {
    showDeleteAll();
  } else {
    hiddenDeleteAll();
  }

  getTask();
  dragItem();
  getNumCheck();
  numCheckTask();
  
  if (taskList.children.length > 0) {
    showDeleteAll();
  }
});




