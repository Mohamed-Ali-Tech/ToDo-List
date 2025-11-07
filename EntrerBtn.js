btn.addEventListener("click", addTask);
inputTask.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});