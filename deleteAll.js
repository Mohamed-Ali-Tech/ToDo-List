deleteAll.addEventListener("click", () => {
  if (taskList.children.length === 0) return;
  
  if (confirm("Are you sure you want to delete all tasks?")) {
    taskList.innerHTML = "";
    localStorage.removeItem("list");
    numCheckTask();
    setNumCheck();
    hiddenDeleteAll();
    
    editMode = false;
    editingTask = null;
    inputTask.value = "";
  }
});