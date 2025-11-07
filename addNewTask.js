function addTask() {
  let taskValue = inputTask.value.trim();
  if (!taskValue) {
    alert("Please enter a task");
    return;
  }

  if (editMode) {

    const taskDiv = editingTask.querySelector(".task");
    
    // Update 
    taskDiv.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.remove();
      }
    });
    taskDiv.appendChild(document.createTextNode(" " + taskValue));
    
    editingTask.classList.remove("edit");
    editMode = false;
    editingTask = null;
  } else {
    // Create new task
    let li = document.createElement("li");
    li.innerHTML = `
      <div  class="task">
        <i class="fa-regular fa-circle"></i> ${taskValue}
      </div>
      <div>
        <i class="fa-solid fa-pen"></i>
        <i class="fa-solid fa-trash"></i>
      </div>
    `;
    li.setAttribute("draggable","true");
    taskList.appendChild(li);
    showDeleteAll();
    dragItem(); 
  }

  inputTask.value = "";
  setTask();
  numCheckTask();
}

taskList.addEventListener("click", (e) => {
  const icon = e.target;
  const li = icon.closest("li");

  if (icon.classList.contains("fa-pen")) {
  // Get task 
    const taskDiv = li.querySelector(".task");
    const taskText = taskDiv.textContent.trim();
    
    inputTask.value = taskText;
    li.classList.add("edit");
    editingTask = li;
    editMode = true;
    inputTask.focus();
  }
});

