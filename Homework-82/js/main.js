"use strict";

const todoKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
};

const todos = [];

const errTodoNotFound = (todoId) => `Todo with id ${todoId} not found`;

const getNewTodoId = (todos) =>
  todos.reduce((maxId, todo) => Math.max(maxId, todo[todoKeys.id]), 0) + 1;

const createTodo = (todos, text) => {
  const newTodo = {
    [todoKeys.id]: getNewTodoId(todos),
    [todoKeys.text]: text,
    [todoKeys.is_completed]: false,
  };
  todos.push(newTodo);
  return newTodo;
};

const completeTodoById = (todos, todoId) => {
  const todo = todos.find((todo) => todo[todoKeys.id] === todoId);

  if (!todo) {
    console.error(errTodoNotFound(todoId));
    return null;
  }
  todo[todoKeys.is_completed] = !todo[todoKeys.is_completed];
  return todo;
};

const deleteTodoById = (todos, todoId) => {
  const todoIndex = todos.findIndex((todo) => todo[todoKeys.id] === todoId);
  if (todoIndex === -1) {
    console.error(errTodoNotFound(todoId));
    return todos;
  }
  todos.splice(todoIndex, 1);
  return todos;
};

const form = document.querySelector(".form");
const input = document.querySelector(".input");
const todosContainer = document.querySelector(".todos");

function createTodoElement(todo) {
  const li = document.createElement("li");
  li.id = todo[todoKeys.id];
  li.classList.add("todo");
  li.innerHTML = `<div class="todo-text">${todo[todoKeys.text]}</div>
          <div class="todo-actions">
            <button class="button-complete button">&#10004;</button>
            <button class="button-delete button">&#10006;</button>
          </div> `;
  return li;
}

function handleCreateTodo(todos, text) {
  const todo = createTodo(todos, text);
  const todoElement = createTodoElement(todo);
  todosContainer.prepend(todoElement);
}

form.addEventListener(`submit`, (event) => {
  event.preventDefault();
  input.value.trim();
  const text = input.value.trim();
  if (text != "") {
    handleCreateTodo(todos, text);
    input.value = "";
  }
});

todosContainer.addEventListener("click", (event) => {
  const todoElement = event.target.closest(".todo");
  if (!todoElement) {
    return;
  }
  const todoId = Number(todoElement.id)
  if (event.target.closest(".button-complete")){
    completeTodoById (todos, todoId)
    todoElement.classList.toggle("completed")
  }
if (event.target.closest(".button-delete")){
    deleteTodoById (todos, todoId)
    todoElement.remove()
}
});
