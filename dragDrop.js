function dragItem() {
  const allLi = document.querySelectorAll("li");

  allLi.forEach(item => {
    item.addEventListener("dragstart", () => {
      drag = item;
      item.classList.add("dragging");
      item.style.opacity = 0.5;
    });

    item.addEventListener("dragend", () => {
      item.classList.remove("dragging");
      item.style.opacity = 1;
      drag = null;
      setTask(); 
    });

    item.addEventListener("dragover", e => {
     e.preventDefault();
     const draggingItem = document.querySelector(".dragging");
     const ul = item.parentElement;

     const itemBounding = item.getBoundingClientRect();
     const distance = e.clientY - itemBounding.top;
     
    
     if(distance > itemBounding.height / 2) ul.insertBefore(draggingItem, item.nextSibling);
     else ul.insertBefore(draggingItem,item);
    });
  });
}



dragItem()




