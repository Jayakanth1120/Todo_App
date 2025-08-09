import React, { useState } from "react";
import { toast } from "react-toastify";

function EditTodoForm({ todo, handleUpdate }) {
  const [value, setValue] = useState(todo.todo);

  //EditTodo
  const handleEdit = (e) => {
    e.preventDefault();
    if (!value) {
      toast.warn("Please Add The Task");
      return;
    }
    handleUpdate(todo, value);
    setValue("");
  };

  return (
    <div className="edit-container">
      <form onSubmit={handleEdit} className="form">
        <input
          type="text"
          className="input-field"
          autoFocus={true}
          placeholder="Write something..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="button">Update</button>
      </form>
    </div>
  );
}

export default EditTodoForm;
