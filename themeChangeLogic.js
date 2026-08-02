import { themeChangeBtn } from "./script.js";

export function updateTheme(theme) {
  if (theme === "darkMode" || theme === null) {
    document.getElementById("all").setAttribute("class", "darkBackground");
    document.getElementById("h1Title").setAttribute("class", "darkTitle");
    document
      .getElementById("description")
      .setAttribute("class", "darkDescription");
    document
      .getElementById("input-area")
      .setAttribute("class", "darkInputCard");
    document
      .getElementById("input-data")
      .setAttribute("class", "darkInputDataCard");
    document.getElementById("taskInput").setAttribute("class", "darkTaskInput");
    document
      .getElementById("dueDateInput")
      .setAttribute("class", "darkDateInput");
    document
      .getElementById("add-task-button")
      .setAttribute("class", "darkAddButton");

    document.querySelectorAll(".done").forEach((btn) => {
      btn.classList.remove("lightDoneBtn");
      btn.classList.add("darkDoneBtn");
    });

    document.querySelectorAll(".edit").forEach((btn) => {
      btn.classList.remove("lightEditBtn");
      btn.classList.add("darkEditBtn");
    });

    document.querySelectorAll(".dateValue").forEach((btn) => {
      btn.classList.remove("lightDateValue");
      btn.classList.add("darkDateValue");
    });

    document.querySelectorAll(".edit").forEach((btn) => {
      btn.classList.remove("lightEditBtn");
      btn.classList.add("darkEditBtn");
    });

    document.querySelectorAll(".newTask").forEach((btn) => {
      btn.classList.remove("lightEditTextInput");
      btn.classList.add("darkEditTextInput");
    });

    document.querySelectorAll(".done-edit-task").forEach((btn) => {
      btn.classList.remove("lightDoneEditTask");
      btn.classList.add("darkDoneEditTask");
    });

    document.querySelectorAll(".newDataInput").forEach((btn) => {
      btn.classList.remove("lightNewInputCard");
      btn.classList.add("darkNewInputCard");
    });

    document.querySelectorAll(".newDate").forEach((btn) => {
      btn.classList.remove("lightEditDateInput");
      btn.classList.add("darkEditDateInput");
    });

    document.querySelectorAll(".taskContainer").forEach((el) => {
      el.classList.remove("lightTaskContainer");
      el.classList.add("darkTaskContainer");
    });

    themeChangeBtn.className = "themeToggle darkMode";
    const circle = themeChangeBtn.querySelector("span");
    if (circle) circle.className = "modeCircle circleRight";
  } else {
    document.getElementById("all").setAttribute("class", "lightBackground");
    document.getElementById("h1Title").setAttribute("class", "lightTitle");
    document
      .getElementById("description")
      .setAttribute("class", "lightDescription");
    document
      .getElementById("input-area")
      .setAttribute("class", "lightInputCard");
    document
      .getElementById("input-data")
      .setAttribute("class", "lightInputDataCard");
    document
      .getElementById("taskInput")
      .setAttribute("class", "lightTaskInput");
    document
      .getElementById("dueDateInput")
      .setAttribute("class", "lightDateInput");
    document
      .getElementById("add-task-button")
      .setAttribute("class", "lightAddButton");

    document.querySelectorAll(".done").forEach((btn) => {
      btn.classList.remove("darkDoneBtn");
      btn.classList.add("lightDoneBtn");
    });

    document.querySelectorAll(".edit").forEach((btn) => {
      btn.classList.remove("darkEditBtn");
      btn.classList.add("lightEditBtn");
    });

    document.querySelectorAll(".dateValue").forEach((btn) => {
      btn.classList.remove("darkDateValue");
      btn.classList.add("lightDateValue");
    });

    document.querySelectorAll(".edit").forEach((btn) => {
      btn.classList.remove("darkEditBtn");
      btn.classList.add("lightEditBtn");
    });

    document.querySelectorAll(".newTask").forEach((btn) => {
      btn.classList.remove("darkEditTextInput");
      btn.classList.add("lightEditTextInput");
    });

    document.querySelectorAll(".done-edit-task").forEach((btn) => {
      btn.classList.remove("darkDoneEditTask");
      btn.classList.add("lightDoneEditTask");
    });

    document.querySelectorAll(".newDataInput").forEach((btn) => {
      btn.classList.remove("darkNewInputCard");
      btn.classList.add("lightNewInputCard");
    });

    document.querySelectorAll(".newDate").forEach((btn) => {
      btn.classList.remove("darkEditDateInput");
      btn.classList.add("lightEditDateInput");
    });

    document.querySelectorAll(".taskContainer").forEach((el) => {
      el.classList.remove("darkTaskContainer");
      el.classList.add("lightTaskContainer");
    });

    themeChangeBtn.className = "themeToggle lightMode";
    const circle = themeChangeBtn.querySelector("span");
    if (circle) circle.className = "modeCircle circleLeft";
  }
}
