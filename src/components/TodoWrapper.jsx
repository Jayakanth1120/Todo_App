import React, { useState } from "react";
import TodoForm from "./TodoForm";
import Todo from "./Todo";
import EditTodoForm from "./EditTodoForm";
import { toast } from "react-toastify";

function TodoWrapper() {
  const [todoList, setTodoList] = useState([]);

  // Add Todo
  const handleAddTodoList = (value) => {
    setTodoList([
      ...todoList,
      {
        id: Math.random(),
        todo: value,
        isEditing: false,
      },
    ]);
  };

  //Editing todo
  const handleEdtiTodo = (item) => {
    setTodoList(
      todoList.map((todo) =>
        todo.id === item.id
          ? {
              ...todo,
              isEditing: true,
            }
          : todo
      )
    );
  };

  //Update the Todo
  const handleUpdate = (item, value) => {
    setTodoList(
      todoList.map((todos) =>
        todos.id === item.id
          ? {
              ...todos,
              todo: value,
              isEditing: false,
            }
          : todos
      )
    );
  };

  //Delete Todo
  const handleDeleteTodo = (id) => {
    toast.error("Delete Task");
    setTodoList(todoList?.filter((x) => x.id !== id));
  };

  return (
    <div className="todo-app">
      <h1>Todo App</h1>
      <TodoForm handleAddTodoList={handleAddTodoList} />
      {todoList.map((item, index) =>
        item.isEditing ? (
          <EditTodoForm key={index} todo={item} handleUpdate={handleUpdate} />
        ) : (
          <Todo
            key={index}
            todo={item}
            handleDeleteTodo={handleDeleteTodo}
            handleEdtiTodo={handleEdtiTodo}
          />
        )
      )}
    </div>
  );
}

export default TodoWrapper;
