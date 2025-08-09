import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

function Todo({ todo, handleDeleteTodo, handleEdtiTodo }) {
  return (
    <div className="todo-list">
      <p>{todo.todo}</p>
      <div>
        <FontAwesomeIcon
          className="edit-icon"
          icon={faPenToSquare}
          color="#7b2cbf"
          onClick={() => handleEdtiTodo(todo)}
        />
        <FontAwesomeIcon
          className="delete-icon"
          icon={faTrash}
          color="#7b2cbf"
          onClick={() => handleDeleteTodo(todo.id)}
        />
      </div>
    </div>
  );
}

export default Todo;
