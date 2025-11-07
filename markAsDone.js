taskList.addEventListener("click", function (e) {
  const icon = e.target;

  // Check 
  if (!icon.classList.contains("fa-circle") && !icon.classList.contains("fa-circle-check")) return;

  if (icon.classList.contains("fa-circle")) {
    icon.classList.remove("fa-circle");
    icon.classList.add("fa-circle-check");
    icon.closest("div").classList.add("check");
    icon.closest("li").classList.add("checked");
    icon.closest("li").style.backgroundColor = "#04c0e6";
  } else {
    icon.classList.remove("fa-circle-check");
    icon.classList.add("fa-circle");
    icon.closest("div").classList.remove("check");
    icon.closest("li").classList.remove("checked");
    icon.closest("li").style.backgroundColor = "#ade8f4";

  }

  setTask();
  numCheckTask();
  setNumCheck();
});
