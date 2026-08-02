const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dueDateInput");
const addToTaskBtn = document.getElementById("add-task-button");
const output = document.getElementById("output");
export const themeChangeBtn = document.getElementById("theme-change-button");

const tasks = JSON.parse(localStorage.getItem("taskData")) || [];
import { updateTheme } from "./themeChangeLogic.js";

const addTask = () => {
  if (taskInput.value.trim() === "") return;
  const task = taskInput.value;
  const dueDate = dateInput.value;
  tasks.push({ task: task, dueDate: dueDate, id: Date.now() });
  localStorage.setItem("taskData", JSON.stringify(tasks));
  taskInput.value = "";
  dateInput.value = "";
  taskInput.focus();
  updateTasks();
};

function taskHTML(id, task, date) {
  return `
    <div id="${id}" class="taskContainer">
      <button class="done">
      <p class="taskValue">${task}</p></button>
      <p class="dateValue">${date === "" ? "" : findDueDate(date)}</p>
      <button class="edit">Edit</button>
    </div>
  `;
}

function updateEventListeners() {
  document.querySelectorAll(".done").forEach((btn) => {
    btn.addEventListener("click", () => deleteTask(btn));
  });
  document.querySelectorAll(".edit").forEach((btn) => {
    btn.addEventListener("click", () => editTask(btn));
  });

  document.querySelectorAll(".taskContainer").forEach((el) => {
    const id = +el.id;
    const task = tasks.find((t) => t.id === id);
    findHighlighter(el, findDueDate(task.dueDate));
  });
}

const updateTasks = () => {
  if (tasks.length === 0) return;
  const htmlStr = taskHTML(
    tasks[tasks.length - 1].id,
    tasks[tasks.length - 1].task,
    tasks[tasks.length - 1].dueDate
  );
  output.insertAdjacentHTML("afterbegin", htmlStr);

  updateEventListeners();

  updateTheme(localStorage.getItem("theme"));
  enableDragAndDrop();

  if (tasks.length === 0) return;
  const lastTask = tasks[tasks.length - 1];
  const newTaskEl = output.querySelector(`.taskContainer[id="${lastTask.id}"]`);
  if (!newTaskEl) return;

  newTaskEl.classList.add("taskContainer"); // Add animation class
};

const findHighlighter = (el, due) => {
  el.classList.remove("dueOver", "dueTomorrow", "dueToday");

  if (due === "Overdue") {
    el.classList.add("dueOver");
  } else if (due === "Tomorrow") {
    el.classList.add("dueTomorrow");
  } else if (due === "Today") {
    el.classList.add("dueToday");
  }
};

const findDueDate = (dueDate) => {
  if (dueDate === "") return "";
  const nowMs = Date.now();
  const dueMs = new Date(dueDate).getTime();
  if (isNaN(dueMs)) {
    console.error("Invalid due date:", dueDate);
    return "Invalid date";
  }
  const diffMs = dueMs - nowMs;
  const diffInDays = Math.ceil(diffMs / 86400000);
  return findDueDateUnit(diffInDays, new Date(dueDate));
};

const findDueDateUnit = (days, dueDate) => {
  if (days < 0) {
    return "Overdue";
  } else if (days === 0) {
    return "Today";
  } else if (days === 1) {
    return "Tomorrow";
  } else {
    return dueDate.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  }
};

const deleteTask = (button) => {
  const taskElement = button.parentElement;
  const taskIndex = tasks.findIndex(
    (task) => task.id === Number(taskElement.id)
  );

  // Add animation class
  taskElement.classList.add("deleting");

  // Wait for animation then remove
  setTimeout(() => {
    tasks.splice(taskIndex, 1);
    taskElement.remove();
    localStorage.setItem("taskData", JSON.stringify(tasks));
  }, 500);
};

const editTask = (buttonEl) => {
  const taskId = Number(buttonEl.parentElement.id);
  const editTaskIndex = tasks.findIndex((task) => task.id === taskId);
  if (editTaskIndex === -1) return;

  const todo = buttonEl.parentElement;
  const previousValue = tasks[editTaskIndex].task;
  const previousDate = tasks[editTaskIndex].dueDate;
  todo.innerHTML = `
   <div class="taskEditContainer">
  <div class="newDataInput">
        <input class="newTask" value="${previousValue.trim()}">
        <input type="date" class="newDate" value="${previousDate}">
      </div>

        <button class="done-edit-task">Done</button>
    </div>
   `;

  updateTheme(localStorage.getItem("theme"));

  const newTaskValue = todo.querySelector(".newTask");
  const newDate = todo.querySelector(".newDate");

  const changeTask = () => {
    if (newTaskValue.value.trim() === "") return;
    tasks[editTaskIndex].task = newTaskValue.value;
    tasks[editTaskIndex].dueDate = newDate.value;
    todo.className = "taskContainer";
    todo.innerHTML = `
      <button class="done"><p class="taskValue">${
        tasks[editTaskIndex].task
      }</p></button>
              <p class="dateValue">${
                tasks[editTaskIndex].dueDate === ""
                  ? ""
                  : findDueDate(tasks[editTaskIndex].dueDate)
              }</p>
              <button class="edit">Edit</button>
     `;
    updateEventListeners();

    updateTheme(localStorage.getItem("theme"));

    findHighlighter(todo, findDueDate(tasks[editTaskIndex].dueDate));

    enableDragAndDrop();

    localStorage.setItem("taskData", JSON.stringify(tasks));
    taskInput.focus();
  };

  newTaskValue.select();

  const doneBtn = todo.querySelector(".done-edit-task");
  doneBtn.addEventListener("click", changeTask);

  [newTaskValue, newDate].forEach((input) =>
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") doneBtn.click();
    })
  );
  updateEventListeners();
};

const updatePage = () => {
  output.innerHTML = ""; // Clear the output container

  [...tasks].reverse().forEach((task) => {
    output.innerHTML += taskHTML(task.id, task.task, task.dueDate);
  });

  updateEventListeners();

  enableDragAndDrop(); // Re-enable drag-and-drop functionality after updating the page
  updateTheme(localStorage.getItem("theme"));

  // Save the updated tasks to localStorage
  localStorage.setItem("taskData", JSON.stringify(tasks));
  taskInput.focus();
  // Fix the toggle button circle on page load
  const circle = themeChangeBtn.querySelector("span");
  const currentTheme = localStorage.getItem("theme");
  if (circle) {
    if (currentTheme === "darkMode") {
      themeChangeBtn.className = "themeToggle darkMode";
      circle.className = "modeCircle circleRight";
    } else if (currentTheme === "lightMode") {
      themeChangeBtn.className = "themeToggle lightMode";
      circle.className = "modeCircle circleLeft";
    } else {
      themeChangeBtn.className = "themeToggle darkMode";
      circle.className = "modeCircle circleRight";
    }
  }
};

// Enable drag-and-drop functionality
const enableDragAndDrop = () => {
  const taskElements = document.querySelectorAll("#output > div");

  taskElements.forEach((taskElement) => {
    taskElement.setAttribute("draggable", true);

    taskElement.addEventListener("dragstart", (e) => {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", taskElement.id);
      // Add dragging class after a tiny delay to prevent flash
      requestAnimationFrame(() => {
        taskElement.classList.add("dragging");
      });
    });

    taskElement.addEventListener("dragend", () => {
      taskElement.classList.remove("dragging");
      updateTaskOrder();
    });

    taskElement.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";

      const draggingElement = document.querySelector(".dragging");
      if (!draggingElement || draggingElement === taskElement) return;

      const bounding = taskElement.getBoundingClientRect();
      const offset = e.clientY - bounding.top;

      if (offset > bounding.height / 2) {
        taskElement.parentNode.insertBefore(
          draggingElement,
          taskElement.nextSibling
        );
      } else {
        taskElement.parentNode.insertBefore(draggingElement, taskElement);
      }
    });

    // Add dragenter and dragleave to prevent flashing
    taskElement.addEventListener("dragenter", (e) => {
      e.preventDefault();
    });

    taskElement.addEventListener("dragleave", (e) => {
      e.preventDefault();
    });
  });
};

const updateTaskOrder = () => {
  const taskElements = document.querySelectorAll("#output > div");
  const newOrder = Array.from(taskElements).map((taskElement) => {
    const taskId = Number(taskElement.id);
    return tasks.find((task) => task.id === taskId);
  });

  // Save the reverse of the displayed order so stored array
  // remains consistent with how `updatePage()` renders (which reverses on render).
  tasks.length = 0;
  tasks.push(...newOrder.reverse());
  localStorage.setItem("taskData", JSON.stringify(tasks));
};

addToTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

dateInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
updatePage();

themeChangeBtn.addEventListener("click", () => {
  const isLight = themeChangeBtn.classList.contains("lightMode");
  const circle = themeChangeBtn.querySelector("span");

  if (isLight) {
    // Switch to dark mode
    updateTheme("darkMode");
    themeChangeBtn.classList.remove("lightMode");
    themeChangeBtn.classList.add("darkMode");
    circle.classList.remove("circleLeft");
    circle.classList.add("circleRight");
    localStorage.setItem("theme", "darkMode");
  } else {
    // Switch to light mode
    updateTheme("lightMode");
    themeChangeBtn.classList.remove("darkMode");
    themeChangeBtn.classList.add("lightMode");
    circle.classList.remove("circleRight");
    circle.classList.add("circleLeft");
    localStorage.setItem("theme", "lightMode");
  }
});
