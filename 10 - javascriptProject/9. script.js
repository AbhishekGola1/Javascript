const form = document.querySelector("form");
const allTask = document.querySelector("#allTask");
const input = document.querySelector("#task");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value; 

  if (text == "") {
    return;
  }

  const parent = document.createElement("div");
  parent.style.marginBottom = "20px";

  const task = document.createElement("span");
  task.textContent = text;
  task.style.marginRight = "20px";

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.style.marginRight = "10px";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  parent.append(task, doneBtn,deleteBtn);
  allTask.append(parent);


  deleteBtn.addEventListener("click", () => {
    parent.remove();
  });

  doneBtn.addEventListener("click", () => {
    task.style.textDecoration = "line-through";
    task.style.color = "green";
  });

  form.reset();

});  