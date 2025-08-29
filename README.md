# Simple To-Do List Application

A clean, simple, and intuitive To-Do List web application built with vanilla HTML, CSS, and JavaScript. This project allows users to dynamically add, manage, and track their pending and completed tasks.

## Features

* **Add Tasks:** Quickly add new tasks to your "Pending" list through a simple prompt.
* **Complete Tasks:** Check the box next to a task to mark it as complete. The app will ask for confirmation and then move the task to the "Completed" section.
* **Un-complete Tasks:** Made a mistake? Simply uncheck a task in the "Completed" section to move it right back to "Pending".
* **Delete Tasks:** Remove any task from either the "Pending" or "Completed" list. The app will prompt for the task's title to ensure the correct one is deleted.

## How To Use

1.  Clone this repository to your local machine.
2.  Open the `index.html` file in your web browser.
3.  Use the **"Add Task"** button to start adding items to your list.
4.  Use the **"Delete Task"** button to remove items.
5.  Click the checkbox next to a task to move it between the Pending and Completed lists.

## Code Overview

* **`index.html`**: Contains the basic structure of the application, including the containers for pending and completed tasks and the control buttons.
* **`style.css`**: Provides the styling for the application, using Flexbox for a clean, centered layout and a simple color scheme.
* **`script.js`**: Holds all the application logic, including:
    * Event listeners for adding, deleting, and completing tasks.
    * DOM manipulation to dynamically create and move task elements.
    * Use of `prompt()` and `confirm()` to interact with the user.

## Future Improvements

* **UI Enhancements:** Replace browser prompts (`prompt`, `confirm`) with on-page UI elements (e.g., a text input for adding tasks) for a smoother user experience.
* **Local Storage:** Implement `localStorage` to save the user's tasks, so the list persists even after the browser is refreshed or closed.
* **Edit Functionality:** Add the ability for a user to edit the text of an existing task.